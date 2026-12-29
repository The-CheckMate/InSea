package com.insea;

import org.springframework.boot.test.context.TestConfiguration;
import org.springframework.boot.testcontainers.service.connection.ServiceConnection;
import org.springframework.context.annotation.Bean;
import org.testcontainers.postgresql.PostgreSQLContainer;

/**
 * 테스트용 DB. 테스트할 때마다 Docker로 새로 띄우고 끝나면 지우므로 개발용 DB는 바뀌지 않는다.
 *
 * <p>DB가 필요한 테스트에 {@code @Import(TestDatabase.class)}를 붙인다.
 */
@TestConfiguration(proxyBeanMethods = false)
public class TestDatabase {

    @Bean
    @ServiceConnection
    PostgreSQLContainer postgres() {
        return new PostgreSQLContainer("postgres:17-alpine");
    }
}
