package com.insea.global.response;

import com.insea.global.exception.ErrorCode;
import java.time.OffsetDateTime;
import java.time.ZoneId;
import java.time.temporal.ChronoUnit;
import org.springframework.http.HttpStatus;
import org.springframework.http.HttpStatusCode;
import org.springframework.http.ResponseEntity;

/** 모든 API가 함께 쓰는 응답 형식 */
public record CommonResponse<T>(
        boolean success, int status, T data, Error error, OffsetDateTime timestamp) {

    public record Error(String code, String message) {}

    public static <T> ResponseEntity<CommonResponse<T>> ok(T data) {
        return success(HttpStatus.OK, data);
    }

    /** 돌려줄 값이 없을 때 쓴다. */
    public static ResponseEntity<CommonResponse<Void>> ok() {
        return success(HttpStatus.OK, null);
    }

    public static <T> ResponseEntity<CommonResponse<T>> created(T data) {
        return success(HttpStatus.CREATED, data);
    }

    public static CommonResponse<Void> failure(
            HttpStatusCode status, ErrorCode errorCode, String message) {
        return new CommonResponse<>(
                false, status.value(), null, new Error(errorCode.name(), message), now());
    }

    private static <T> ResponseEntity<CommonResponse<T>> success(HttpStatus status, T data) {
        return ResponseEntity.status(status)
                .body(new CommonResponse<>(true, status.value(), data, null, now()));
    }

    private static OffsetDateTime now() {
        return OffsetDateTime.now(ZoneId.of("Asia/Seoul")).truncatedTo(ChronoUnit.SECONDS);
    }
}
