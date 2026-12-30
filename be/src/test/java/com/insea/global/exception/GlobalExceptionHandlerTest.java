package com.insea.global.exception;

import static org.assertj.core.api.Assertions.assertThat;

import com.insea.global.response.CommonResponse;
import jakarta.validation.Valid;
import jakarta.validation.constraints.Min;
import java.util.List;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.webmvc.test.autoconfigure.WebMvcTest;
import org.springframework.context.annotation.Import;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.test.web.servlet.assertj.MockMvcTester;
import org.springframework.test.web.servlet.assertj.MvcTestResult;
import org.springframework.validation.Errors;
import org.springframework.validation.Validator;
import org.springframework.web.bind.WebDataBinder;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.InitBinder;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@WebMvcTest(GlobalExceptionHandlerTest.TestController.class)
@Import(GlobalExceptionHandlerTest.TestController.class)
class GlobalExceptionHandlerTest {

    @Autowired MockMvcTester mvc;

    @Test
    @DisplayName("성공하면 값을 공통 형식에 담는다")
    void wrapsData() {
        MvcTestResult result = mvc.get().uri("/test/list").exchange();

        assertThat(result).hasStatusOk();
        assertThat(result)
                .bodyJson()
                .isLenientlyEqualTo(
                        """
                        {"success": true, "status": 200, "data": [], "error": null}
                        """);
        assertThat(result)
                .bodyJson()
                .extractingPath("$.timestamp")
                .asString()
                .matches("\\d{4}-\\d{2}-\\d{2}T\\d{2}:\\d{2}:\\d{2}\\+09:00");
    }

    @Test
    @DisplayName("만들었으면 201과 값을 돌려준다")
    void returnsCreated() {
        MvcTestResult result = post("{\"quantity\": 1}");

        assertThat(result).hasStatus(HttpStatus.CREATED);
        assertThat(result)
                .bodyJson()
                .isLenientlyEqualTo(
                        """
                        {"success": true, "status": 201, "data": 1, "error": null}
                        """);
    }

    @Test
    @DisplayName("직접 던진 오류는 정해 둔 상태와 코드로 알린다")
    void handlesBusinessException() {
        assertFailure(
                mvc.get().uri("/test/business").exchange(),
                HttpStatus.CONFLICT,
                "TEST_CONFLICT",
                "이미 있습니다.");
    }

    @Test
    @DisplayName("예상하지 못한 오류는 내용을 숨긴다")
    void hidesUnexpectedException() {
        assertFailure(
                mvc.get().uri("/test/unexpected").exchange(),
                HttpStatus.INTERNAL_SERVER_ERROR,
                "INTERNAL_SERVER_ERROR",
                "잠시 후 다시 시도해 주세요.");
    }

    @Test
    @DisplayName("요청 본문이 잘못되면 검사에 적은 문구로 알린다")
    void explainsInvalidBody() {
        assertFailure(
                post("{\"quantity\": 0}"),
                HttpStatus.BAD_REQUEST,
                "INVALID_REQUEST",
                "마릿수는 1 이상이어야 합니다.");
    }

    @Test
    @DisplayName("검색 조건이 잘못되면 검사에 적은 문구로 알린다")
    void explainsInvalidParameter() {
        assertFailure(
                mvc.get().uri("/test/param?month=0").exchange(),
                HttpStatus.BAD_REQUEST,
                "INVALID_REQUEST",
                "월은 1 이상이어야 합니다.");
    }

    @Test
    @DisplayName("읽을 수 없는 값이면 코드 정보를 숨긴다")
    void hidesDetailsOfUnreadableValue() {
        String message = "요청한 내용을 다시 확인해 주세요.";

        assertFailure(post("{"), HttpStatus.BAD_REQUEST, "INVALID_REQUEST", message);
        assertFailure(
                mvc.get().uri("/test/param?month=abc").exchange(),
                HttpStatus.BAD_REQUEST,
                "INVALID_REQUEST",
                message);
        assertFailure(
                mvc.get().uri("/test/model?quantity=abc").exchange(),
                HttpStatus.BAD_REQUEST,
                "INVALID_REQUEST",
                message);
    }

    @Test
    @DisplayName("없는 주소와 지원하지 않는 요청도 공통 형식으로 알린다")
    void handlesUnknownPathAndMethod() {
        assertFailure(
                mvc.get().uri("/nothing").exchange(),
                HttpStatus.NOT_FOUND,
                "NOT_FOUND",
                "요청한 주소를 찾을 수 없습니다.");
        assertFailure(
                mvc.delete().uri("/test/list").exchange(),
                HttpStatus.METHOD_NOT_ALLOWED,
                "METHOD_NOT_ALLOWED",
                "지원하지 않는 요청입니다.");
    }

    @Test
    @DisplayName("문구가 없는 검사에 걸리면 기본 문구로 알린다")
    void usesDefaultMessageWhenMissing() {
        assertFailure(
                post("{\"quantity\": 999}"),
                HttpStatus.BAD_REQUEST,
                "INVALID_REQUEST",
                "요청한 내용을 다시 확인해 주세요.");
    }

    @Test
    @DisplayName("서버가 잘못된 값을 돌려주면 내용을 숨긴다")
    void hidesInvalidReturnValue() {
        assertFailure(
                mvc.get().uri("/test/invalid-return").exchange(),
                HttpStatus.INTERNAL_SERVER_ERROR,
                "INTERNAL_SERVER_ERROR",
                "잠시 후 다시 시도해 주세요.");
    }

    @Test
    @DisplayName("JSON을 받지 않는다고 요청해도 오류는 JSON으로 알린다")
    void respondsWithJsonRegardlessOfAcceptHeader() {
        assertFailure(
                mvc.get().uri("/test/business").accept(MediaType.TEXT_PLAIN).exchange(),
                HttpStatus.CONFLICT,
                "TEST_CONFLICT",
                "이미 있습니다.");
        assertFailure(
                mvc.get().uri("/nothing").accept(MediaType.TEXT_PLAIN).exchange(),
                HttpStatus.NOT_FOUND,
                "NOT_FOUND",
                "요청한 주소를 찾을 수 없습니다.");
    }

    private MvcTestResult post(String body) {
        return mvc.post()
                .uri("/test/body")
                .contentType(MediaType.APPLICATION_JSON)
                .content(body)
                .exchange();
    }

    private void assertFailure(
            MvcTestResult result, HttpStatus status, String code, String message) {
        assertThat(result).hasStatus(status);
        assertThat(result)
                .bodyJson()
                .isLenientlyEqualTo(
                        """
                        {
                          "success": false,
                          "status": %d,
                          "data": null,
                          "error": {"code": "%s", "message": "%s"}
                        }
                        """
                                .formatted(status.value(), code, message));
    }

    @RestController
    static class TestController {

        @GetMapping("/test/list")
        ResponseEntity<CommonResponse<List<String>>> list() {
            return CommonResponse.ok(List.of());
        }

        @GetMapping("/test/business")
        void business() {
            throw new BusinessException(TestErrorCode.TEST_CONFLICT);
        }

        @GetMapping("/test/unexpected")
        void unexpected() {
            throw new IllegalStateException("비밀 정보");
        }

        @GetMapping("/test/param")
        void param(@RequestParam @Min(value = 1, message = "월은 1 이상이어야 합니다.") int month) {}

        @GetMapping("/test/invalid-return")
        @Min(value = 1, message = "비밀 정보")
        int invalidReturn() {
            return 0;
        }

        @InitBinder
        void addValidator(WebDataBinder binder) {
            if (binder.getTarget() instanceof TestRequest) {
                binder.addValidators(new NoMessageValidator());
            }
        }

        @GetMapping("/test/model")
        void model(@Valid TestRequest request) {}

        @PostMapping("/test/body")
        ResponseEntity<CommonResponse<Integer>> body(@Valid @RequestBody TestRequest request) {
            return CommonResponse.created(request.quantity());
        }
    }

    record TestRequest(@Min(value = 1, message = "마릿수는 1 이상이어야 합니다.") int quantity) {}

    static class NoMessageValidator implements Validator {

        @Override
        public boolean supports(Class<?> type) {
            return type == TestRequest.class;
        }

        @Override
        public void validate(Object target, Errors errors) {
            if (((TestRequest) target).quantity() == 999) {
                errors.reject("too-many");
            }
        }
    }

    enum TestErrorCode implements ErrorCode {
        TEST_CONFLICT;

        @Override
        public HttpStatus getStatus() {
            return HttpStatus.CONFLICT;
        }

        @Override
        public String getMessage() {
            return "이미 있습니다.";
        }
    }
}
