package com.insea.global.exception;

import lombok.Getter;

/** 앱에 오류로 알려야 할 때 던진다. 예: {@code throw new BusinessException(SPECIES_NOT_FOUND)} */
@Getter
public class BusinessException extends RuntimeException {

    private final ErrorCode errorCode;

    public BusinessException(ErrorCode errorCode) {
        super(errorCode.name());
        this.errorCode = errorCode;
    }
}
