package com.srt.backend.dto.request;

import jakarta.validation.constraints.NotBlank;
import lombok.Data;

@Data
public class TaskRequestDTO {

    @NotBlank(message = "Tên công việc không được để trống")
    private String title;

    private String description;
}
