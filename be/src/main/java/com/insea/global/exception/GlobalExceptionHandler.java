package com.insea.global.exception;

import com.insea.global.response.CommonResponse;
import java.util.List;
import java.util.Objects;
import lombok.extern.slf4j.Slf4j;
import org.springframework.context.MessageSourceResolvable;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.HttpStatusCode;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.validation.FieldError;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;
import org.springframework.web.context.request.WebRequest;
import org.springframework.web.method.annotation.HandlerMethodValidationException;
import org.springframework.web.servlet.mvc.method.annotation.ResponseEntityExceptionHandler;

/** 모든 오류를 {@link CommonResponse} 형식으로 바꾼다. */
@Slf4j
@RestControllerAdvice
public class GlobalExceptionHandler extends ResponseEntityExceptionHandler {

    @ExceptionHandler
    ResponseEntity<Object> handleBusinessException(BusinessException e, WebRequest request) {
        ErrorCode errorCode = e.getErrorCode();
        return respond(
                e,
                new HttpHeaders(),
                errorCode.getStatus(),
                errorCode,
                errorCode.getMessage(),
                request);
    }

    @ExceptionHandler
    ResponseEntity<Object> handleUnexpectedException(Exception e, WebRequest request) {
        log.error("처리하지 못한 오류", e);
        ErrorCode errorCode = CommonErrorCode.INTERNAL_SERVER_ERROR;
        return respond(
                e,
                new HttpHeaders(),
                errorCode.getStatus(),
                errorCode,
                errorCode.getMessage(),
                request);
    }

    /** {@code @Valid}로 검사한 요청 본문이 잘못된 경우 */
    @Override
    protected ResponseEntity<Object> handleMethodArgumentNotValid(
            MethodArgumentNotValidException e,
            HttpHeaders headers,
            HttpStatusCode status,
            WebRequest request) {
        return respondInvalid(e, e.getAllErrors(), status, request);
    }

    /** 주소나 검색 조건으로 받은 값이 잘못된 경우 */
    @Override
    protected ResponseEntity<Object> handleHandlerMethodValidationException(
            HandlerMethodValidationException e,
            HttpHeaders headers,
            HttpStatusCode status,
            WebRequest request) {
        return respondInvalid(e, e.getAllErrors(), status, request);
    }

    /** 없는 주소, 읽을 수 없는 JSON처럼 Spring이 알려 주는 나머지 오류 */
    @Override
    protected ResponseEntity<Object> handleExceptionInternal(
            Exception e,
            Object body,
            HttpHeaders headers,
            HttpStatusCode status,
            WebRequest request) {
        if (status.is5xxServerError()) {
            log.error("처리하지 못한 오류", e);
        }
        ErrorCode errorCode = toErrorCode(status);
        return respond(e, headers, status, errorCode, errorCode.getMessage(), request);
    }

    private ResponseEntity<Object> respondInvalid(
            Exception e,
            List<? extends MessageSourceResolvable> errors,
            HttpStatusCode status,
            WebRequest request) {
        // 요청이 아니라 서버가 돌려준 값이 잘못된 경우다.
        if (status.is5xxServerError()) {
            return handleExceptionInternal(e, null, new HttpHeaders(), status, request);
        }
        ErrorCode errorCode = toErrorCode(status);
        // 형식이 달라 값을 읽지 못한 오류의 문구에는 코드 정보가 들어 있어 보여 주지 않는다.
        String message =
                errors.stream()
                        .filter(error -> !(error instanceof FieldError f && f.isBindingFailure()))
                        .map(MessageSourceResolvable::getDefaultMessage)
                        .filter(Objects::nonNull)
                        .findFirst()
                        .orElse(errorCode.getMessage());
        return respond(e, new HttpHeaders(), status, errorCode, message, request);
    }

    private ResponseEntity<Object> respond(
            Exception e,
            HttpHeaders headers,
            HttpStatusCode status,
            ErrorCode errorCode,
            String message,
            WebRequest request) {
        // 형식을 정해 두지 않으면 JSON을 받지 않는다고 한 요청에는 오류를 보내지 못한다.
        HttpHeaders jsonHeaders = new HttpHeaders();
        jsonHeaders.putAll(headers);
        jsonHeaders.setContentType(MediaType.APPLICATION_JSON);
        CommonResponse<Void> response = CommonResponse.failure(status, errorCode, message);
        return super.handleExceptionInternal(e, response, jsonHeaders, status, request);
    }

    private static ErrorCode toErrorCode(HttpStatusCode status) {
        if (status.is5xxServerError()) {
            return CommonErrorCode.INTERNAL_SERVER_ERROR;
        }
        return switch (HttpStatus.resolve(status.value())) {
            case NOT_FOUND -> CommonErrorCode.NOT_FOUND;
            case METHOD_NOT_ALLOWED -> CommonErrorCode.METHOD_NOT_ALLOWED;
            case null, default -> CommonErrorCode.INVALID_REQUEST;
        };
    }
}
