package jp.co.developersb.dto.chapter4_dto;

import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

public record ProductRequest4(
        @NotBlank(message = "商品名の入力は必須です。")
        String name,

        @NotNull(message = "値段の入力は必須です。")
        @Min(value = 1, message = "値段は1円以上で入力してください。")
        Integer price,

        @NotNull(message = "在庫数の入力は必要です。")
        @Min(value = 0, message = "在庫数は０以上で入力してください。")
        Integer stock
) {}
