import { Component, OnInit, OnDestroy, ElementRef, ViewChild, AfterViewInit, HostListener, NgZone } from '@angular/core';
import * as THREE from 'three';

@Component({
    selector: 'app-globe',
    templateUrl: './globe.component.html',
    styleUrls: ['./globe.component.css']
})
export class GlobeComponent implements AfterViewInit, OnDestroy {
    @ViewChild('globeCanvas') private canvasRef!: ElementRef<HTMLCanvasElement>;

    private renderer!: THREE.WebGLRenderer;
    private scene!: THREE.Scene;
    private camera!: THREE.PerspectiveCamera;
    private globe!: THREE.Group;
    private points!: THREE.Points;
    private connections: THREE.Line[] = [];
    private animationId!: number;
    private isDragging = false;
    private previousMousePosition = { x: 0, y: 0 };
    private rotationVelocity = { x: 0, y: 0.002 };

    constructor(private ngZone: NgZone) { }

    ngAfterViewInit(): void {
        this.ngZone.runOutsideAngular(() => {
            this.initScene();
            this.createGlobe();
            this.createConnectionPoints();
            this.createArcs();
            this.animate();
        });
    }

    private initScene(): void {
        const canvas = this.canvasRef.nativeElement;
        const container = canvas.parentElement!;

        this.scene = new THREE.Scene();

        this.camera = new THREE.PerspectiveCamera(60, container.clientWidth / container.clientHeight, 0.1, 1000);
        this.camera.position.z = 200;

        this.renderer = new THREE.WebGLRenderer({
            canvas,
            alpha: true,
            antialias: true
        });
        this.renderer.setSize(container.clientWidth, container.clientHeight);
        this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    }

    private createGlobe(): void {
        this.globe = new THREE.Group();

        // Main sphere (wireframe)
        const sphereGeometry = new THREE.SphereGeometry(80, 64, 64);
        const sphereMaterial = new THREE.MeshBasicMaterial({
            color: 0x00f5ff,
            wireframe: true,
            transparent: true,
            opacity: 0.15
        });
        const sphere = new THREE.Mesh(sphereGeometry, sphereMaterial);
        this.globe.add(sphere);

        // Inner glow sphere
        const glowGeometry = new THREE.SphereGeometry(75, 32, 32);
        const glowMaterial = new THREE.MeshBasicMaterial({
            color: 0x00f5ff,
            transparent: true,
            opacity: 0.05,
            side: THREE.BackSide
        });
        const glowSphere = new THREE.Mesh(glowGeometry, glowMaterial);
        this.globe.add(glowSphere);

        // Latitude lines
        for (let i = -60; i <= 60; i += 30) {
            const latGeometry = new THREE.RingGeometry(
                Math.cos(i * Math.PI / 180) * 80 - 0.2,
                Math.cos(i * Math.PI / 180) * 80 + 0.2,
                64
            );
            const latMaterial = new THREE.MeshBasicMaterial({
                color: 0xbf00ff,
                transparent: true,
                opacity: 0.2,
                side: THREE.DoubleSide
            });
            const latRing = new THREE.Mesh(latGeometry, latMaterial);
            latRing.position.y = Math.sin(i * Math.PI / 180) * 80;
            latRing.rotation.x = Math.PI / 2;
            this.globe.add(latRing);
        }

        this.scene.add(this.globe);
    }

    private createConnectionPoints(): void {
        // Simulated city locations (lat, lon)
        const cities = [
            { lat: 48.8566, lon: 2.3522 },   // Paris
            { lat: 40.7128, lon: -74.0060 }, // New York
            { lat: 35.6762, lon: 139.6503 }, // Tokyo
            { lat: 51.5074, lon: -0.1278 },  // London
            { lat: 1.3521, lon: 103.8198 },  // Singapore
            { lat: -33.8688, lon: 151.2093 }, // Sydney
            { lat: 55.7558, lon: 37.6173 },  // Moscow
            { lat: 25.2048, lon: 55.2708 },  // Dubai
            { lat: 37.7749, lon: -122.4194 }, // San Francisco
            { lat: -23.5505, lon: -46.6333 }, // São Paulo
        ];

        const positions = new Float32Array(cities.length * 3);

        cities.forEach((city, i) => {
            const phi = (90 - city.lat) * (Math.PI / 180);
            const theta = (city.lon + 180) * (Math.PI / 180);

            positions[i * 3] = -80 * Math.sin(phi) * Math.cos(theta);
            positions[i * 3 + 1] = 80 * Math.cos(phi);
            positions[i * 3 + 2] = 80 * Math.sin(phi) * Math.sin(theta);
        });

        const geometry = new THREE.BufferGeometry();
        geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));

        const material = new THREE.PointsMaterial({
            color: 0xff00aa,
            size: 5,
            transparent: true,
            opacity: 0.9,
            blending: THREE.AdditiveBlending
        });

        this.points = new THREE.Points(geometry, material);
        this.globe.add(this.points);
    }

    private createArcs(): void {
        const pairs = [
            [0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 0], [1, 8], [3, 6], [4, 7]
        ];

        const positions = this.points.geometry.getAttribute('position');

        pairs.forEach(([startIdx, endIdx]) => {
            const start = new THREE.Vector3(
                positions.getX(startIdx),
                positions.getY(startIdx),
                positions.getZ(startIdx)
            );
            const end = new THREE.Vector3(
                positions.getX(endIdx),
                positions.getY(endIdx),
                positions.getZ(endIdx)
            );

            const midPoint = new THREE.Vector3().addVectors(start, end).multiplyScalar(0.5);
            midPoint.normalize().multiplyScalar(120);

            const curve = new THREE.QuadraticBezierCurve3(start, midPoint, end);
            const points = curve.getPoints(50);
            const geometry = new THREE.BufferGeometry().setFromPoints(points);

            const material = new THREE.LineBasicMaterial({
                color: 0x00f5ff,
                transparent: true,
                opacity: 0.4,
                blending: THREE.AdditiveBlending
            });

            const arc = new THREE.Line(geometry, material);
            this.connections.push(arc);
            this.globe.add(arc);
        });
    }

    @HostListener('mousedown', ['$event'])
    onMouseDown(event: MouseEvent): void {
        this.isDragging = true;
        this.previousMousePosition = { x: event.clientX, y: event.clientY };
    }

    @HostListener('document:mouseup')
    onMouseUp(): void {
        this.isDragging = false;
    }

    @HostListener('mousemove', ['$event'])
    onMouseMove(event: MouseEvent): void {
        if (!this.isDragging) return;

        const deltaX = event.clientX - this.previousMousePosition.x;
        const deltaY = event.clientY - this.previousMousePosition.y;

        this.rotationVelocity.x = deltaY * 0.0001;
        this.rotationVelocity.y = deltaX * 0.0001;

        this.globe.rotation.y += deltaX * 0.005;
        this.globe.rotation.x += deltaY * 0.005;

        this.previousMousePosition = { x: event.clientX, y: event.clientY };
    }

    private animate(): void {
        this.animationId = requestAnimationFrame(() => this.animate());

        if (!this.isDragging) {
            this.globe.rotation.y += this.rotationVelocity.y;
            this.globe.rotation.x += this.rotationVelocity.x;

            // Dampen rotation
            this.rotationVelocity.x *= 0.98;
            if (Math.abs(this.rotationVelocity.x) < 0.0001) {
                this.rotationVelocity.x = 0;
            }
        }

        // Pulse the connection points
        const time = Date.now() * 0.001;
        if (this.points) {
            (this.points.material as THREE.PointsMaterial).size = 5 + Math.sin(time * 2) * 2;
        }

        this.renderer.render(this.scene, this.camera);
    }

    @HostListener('window:resize')
    onResize(): void {
        const container = this.canvasRef.nativeElement.parentElement!;
        this.camera.aspect = container.clientWidth / container.clientHeight;
        this.camera.updateProjectionMatrix();
        this.renderer.setSize(container.clientWidth, container.clientHeight);
    }

    ngOnDestroy(): void {
        if (this.animationId) {
            cancelAnimationFrame(this.animationId);
        }
    }
}
