package com.insea;

import static org.assertj.core.api.Assertions.assertThat;

import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Nested;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.webmvc.test.autoconfigure.AutoConfigureMockMvc;
import org.springframework.context.annotation.Import;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.test.web.servlet.assertj.MockMvcTester;

@SpringBootTest
@Import(TestDatabase.class)
@AutoConfigureMockMvc
class InSeaApplicationTest {

    @Autowired MockMvcTester mvc;

    @Test
    @DisplayName("서버 상태를 확인할 수 있다")
    void exposesHealth() {
        assertThat(mvc.get().uri("/actuator/health")).hasStatusOk();
    }

    @Test
    @DisplayName("개발할 때는 API 문서를 볼 수 있다")
    void exposesApiDocsInDevelopment() {
        assertThat(mvc.get().uri("/v3/api-docs")).hasStatusOk();
    }

    @Nested
    @ActiveProfiles("prod")
    class Prod {

        @Test
        @DisplayName("실제 서비스에서는 API 문서를 공개하지 않는다")
        void hidesApiDocs() {
            assertThat(mvc.get().uri("/v3/api-docs")).hasStatus(404);
            assertThat(mvc.get().uri("/swagger-ui/index.html")).hasStatus(404);
        }
    }
}
