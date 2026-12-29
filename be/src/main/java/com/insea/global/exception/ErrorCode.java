package com.insea.global.exception;

import org.springframework.http.HttpStatus;

/**
 * 앱이 구분할 오류. 기능마다 enum으로 만든다. 예: {@code SpeciesErrorCode.SPECIES_NOT_FOUND}
 *
 * <p>enum 상수의 이름이 그대로 응답의 {@code error.code}가 된다.
 */
public interface ErrorCode {

    String name();

    HttpStatus getStatus();

    /** 사용자에게 보여 주는 안내 문구 */
    String getMessage();
}
