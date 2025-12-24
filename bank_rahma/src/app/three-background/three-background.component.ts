import { Component, OnInit, OnDestroy, ElementRef, ViewChild, AfterViewInit, HostListener, NgZone } from '@angular/core';
import * as THREE from 'three';

@Component({
    selector: 'app-three-background',
    templateUrl: './three-background.component.html',
    styleUrls: ['./three-background.component.css']
})
export class ThreeBackgroundComponent implements AfterViewInit, OnDestroy {
    @ViewChild('canvas') private canvasRef!: ElementRef<HTMLCanvasElement>;

    private renderer!: THREE.WebGLRenderer;
    private scene!: THREE.Scene;
    private camera!: THREE.PerspectiveCamera;
    private particles!: THREE.Points;
    private geometricShapes: THREE.Mesh[] = [];
    private animationId!: number;
    private mouseX = 0;
    private mouseY = 0;
    private targetMouseX = 0;
    private targetMouseY = 0;

    constructor(private ngZone: NgZone) { }

    ngAfterViewInit(): void {
        this.ngZone.runOutsideAngular(() => {
            this.initScene();
            this.createParticles();
            this.createGeometricShapes();
            this.animate();
        });
    }

    private initScene(): void {
        const canvas = this.canvasRef.nativeElement;

        // Scene
        this.scene = new THREE.Scene();

        // Camera
        this.camera = new THREE.PerspectiveCamera(
            75,
            window.innerWidth / window.innerHeight,
            0.1,
            1000
        );
        this.camera.position.z = 50;

        // Renderer
        this.renderer = new THREE.WebGLRenderer({
            canvas,
            alpha: true,
            antialias: true
        });
        this.renderer.setSize(window.innerWidth, window.innerHeight);
        this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    }

    private createParticles(): void {
        const particleCount = 5000;
        const positions = new Float32Array(particleCount * 3);
        const colors = new Float32Array(particleCount * 3);
        const sizes = new Float32Array(particleCount);

        const colorCyan = new THREE.Color(0x00f5ff);
        const colorPurple = new THREE.Color(0xbf00ff);
        const colorPink = new THREE.Color(0xff00aa);

        for (let i = 0; i < particleCount; i++) {
            const i3 = i * 3;

            // Position in a spherical distribution
            const radius = 50 + Math.random() * 100;
            const theta = Math.random() * Math.PI * 2;
            const phi = Math.acos((Math.random() * 2) - 1);

            positions[i3] = radius * Math.sin(phi) * Math.cos(theta);
            positions[i3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
            positions[i3 + 2] = radius * Math.cos(phi) - 30;

            // Random color between cyan, purple, and pink
            const colorChoice = Math.random();
            let color: THREE.Color;
            if (colorChoice < 0.33) {
                color = colorCyan;
            } else if (colorChoice < 0.66) {
                color = colorPurple;
            } else {
                color = colorPink;
            }

            colors[i3] = color.r;
            colors[i3 + 1] = color.g;
            colors[i3 + 2] = color.b;

            sizes[i] = Math.random() * 2 + 0.5;
        }

        const geometry = new THREE.BufferGeometry();
        geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
        geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
        geometry.setAttribute('size', new THREE.BufferAttribute(sizes, 1));

        const material = new THREE.PointsMaterial({
            size: 1.5,
            vertexColors: true,
            transparent: true,
            opacity: 0.8,
            blending: THREE.AdditiveBlending,
            sizeAttenuation: true
        });

        this.particles = new THREE.Points(geometry, material);
        this.scene.add(this.particles);
    }

    private createGeometricShapes(): void {
        const shapes = [
            { geometry: new THREE.IcosahedronGeometry(8, 0), position: [-40, 20, -30], color: 0x00f5ff },
            { geometry: new THREE.OctahedronGeometry(6, 0), position: [35, -15, -20], color: 0xbf00ff },
            { geometry: new THREE.TorusGeometry(5, 1.5, 16, 100), position: [-30, -25, -40], color: 0xff00aa },
            { geometry: new THREE.TetrahedronGeometry(5, 0), position: [40, 30, -50], color: 0x00f5ff },
            { geometry: new THREE.DodecahedronGeometry(4, 0), position: [0, 35, -35], color: 0xbf00ff },
        ];

        shapes.forEach((shape, index) => {
            const material = new THREE.MeshBasicMaterial({
                color: shape.color,
                wireframe: true,
                transparent: true,
                opacity: 0.4
            });

            const mesh = new THREE.Mesh(shape.geometry, material);
            mesh.position.set(shape.position[0], shape.position[1], shape.position[2]);
            mesh.userData['rotationSpeed'] = {
                x: (Math.random() - 0.5) * 0.01,
                y: (Math.random() - 0.5) * 0.01,
                z: (Math.random() - 0.5) * 0.01
            };
            mesh.userData['floatOffset'] = Math.random() * Math.PI * 2;

            this.geometricShapes.push(mesh);
            this.scene.add(mesh);
        });
    }

    @HostListener('window:mousemove', ['$event'])
    onMouseMove(event: MouseEvent): void {
        this.targetMouseX = (event.clientX / window.innerWidth) * 2 - 1;
        this.targetMouseY = -(event.clientY / window.innerHeight) * 2 + 1;
    }

    @HostListener('window:resize')
    onResize(): void {
        this.camera.aspect = window.innerWidth / window.innerHeight;
        this.camera.updateProjectionMatrix();
        this.renderer.setSize(window.innerWidth, window.innerHeight);
    }

    private animate(): void {
        this.animationId = requestAnimationFrame(() => this.animate());

        const time = Date.now() * 0.001;

        // Smooth mouse following
        this.mouseX += (this.targetMouseX - this.mouseX) * 0.05;
        this.mouseY += (this.targetMouseY - this.mouseY) * 0.05;

        // Rotate particles based on mouse
        if (this.particles) {
            this.particles.rotation.y = this.mouseX * 0.3;
            this.particles.rotation.x = this.mouseY * 0.2;
            this.particles.rotation.z += 0.0005;
        }

        // Animate geometric shapes
        this.geometricShapes.forEach((mesh, index) => {
            const rotSpeed = mesh.userData['rotationSpeed'];
            mesh.rotation.x += rotSpeed.x;
            mesh.rotation.y += rotSpeed.y;
            mesh.rotation.z += rotSpeed.z;

            // Floating animation
            const floatOffset = mesh.userData['floatOffset'];
            mesh.position.y += Math.sin(time + floatOffset) * 0.02;
        });

        // Camera subtle movement
        this.camera.position.x = this.mouseX * 5;
        this.camera.position.y = this.mouseY * 3;
        this.camera.lookAt(0, 0, 0);

        this.renderer.render(this.scene, this.camera);
    }

    ngOnDestroy(): void {
        if (this.animationId) {
            cancelAnimationFrame(this.animationId);
        }
        if (this.renderer) {
            this.renderer.dispose();
        }
        if (this.particles) {
            this.particles.geometry.dispose();
            (this.particles.material as THREE.Material).dispose();
        }
        this.geometricShapes.forEach(mesh => {
            mesh.geometry.dispose();
            (mesh.material as THREE.Material).dispose();
        });
    }
}
