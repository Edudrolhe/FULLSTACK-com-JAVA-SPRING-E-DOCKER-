package com.edudrolhe.docker_manager.config;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import com.github.dockerjava.api.DockerClient;
import com.github.dockerjava.core.DefaultDockerClientConfig;
import com.github.dockerjava.core.DockerClientBuilder;
import com.github.dockerjava.core.RemoteApiVersion;
import com.github.dockerjava.httpclient5.ApacheDockerHttpClient;

@Configuration
public class DockerClientConfig {

    @Value("${docker.socket.path}")
    private String dockerSocketPath;

       @Bean
    public DockerClient buildDockerClient() {
        // 1. Iniciamos o builder com a versão 1.44 como padrão
        DefaultDockerClientConfig.Builder dockerClientConfigBuilder = DefaultDockerClientConfig
                .createDefaultConfigBuilder()
                .withApiVersion(RemoteApiVersion.VERSION_1_44); // <--- Força a versão aqui fora

        // 2. Se o caminho do socket for passado, usamos ele
        if (this.dockerSocketPath != null && !this.dockerSocketPath.isEmpty()) {
            dockerClientConfigBuilder.withDockerHost(dockerSocketPath);
        }

        DefaultDockerClientConfig dockerClientConfig = dockerClientConfigBuilder.build();

        ApacheDockerHttpClient dockerHttpClient = new ApacheDockerHttpClient.Builder()
                .dockerHost(dockerClientConfig.getDockerHost())
                .build();
        
        return DockerClientBuilder.getInstance(dockerClientConfig)
                .withDockerHttpClient(dockerHttpClient)
                .build();
    }

    
}
