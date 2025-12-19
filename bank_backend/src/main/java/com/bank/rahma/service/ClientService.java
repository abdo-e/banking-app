package com.bank.rahma.service;

import com.bank.rahma.model.Client;
import com.bank.rahma.repository.ClientRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class ClientService {

    @Autowired
    private ClientRepository clientRepository;

    public List<Client> getAllClients() {
        return clientRepository.findAll();
    }

    public Optional<Client> getClientById(Long id) {
        return clientRepository.findById(id);
    }

    public Client addClient(Client client) {
        return clientRepository.save(client);
    }

    public Client updateClient(Long id, Client updatedClient) {
        return clientRepository.findById(id)
                .map(client -> {
                    if (updatedClient.getAccount_password() != null)
                        client.setAccount_password(updatedClient.getAccount_password());
                    if (updatedClient.getFirst_name() != null)
                        client.setFirst_name(updatedClient.getFirst_name());
                    if (updatedClient.getLast_name() != null)
                        client.setLast_name(updatedClient.getLast_name());
                    if (updatedClient.getNumtel() != null)
                        client.setNumtel(updatedClient.getNumtel());
                    if (updatedClient.getAccount_balance() != null)
                        client.setAccount_balance(updatedClient.getAccount_balance());
                    if (updatedClient.getCvv() != null)
                        client.setCvv(updatedClient.getCvv());
                    if (updatedClient.getMail() != null)
                        client.setMail(updatedClient.getMail());
                    return clientRepository.save(client);
                }).orElseThrow(() -> new RuntimeException("Client not found with id " + id));
    }

    public void deleteClient(Long id) {
        clientRepository.deleteById(id);
    }
}
