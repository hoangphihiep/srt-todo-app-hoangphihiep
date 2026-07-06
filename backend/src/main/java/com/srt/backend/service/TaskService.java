package com.srt.backend.service;

import com.srt.backend.dto.request.TaskRequestDTO;
import com.srt.backend.dto.response.TaskResponseDTO;
import com.srt.backend.entity.Task;
import com.srt.backend.mapper.TaskMapper;
import com.srt.backend.repository.TaskRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;

@Service
@RequiredArgsConstructor
public class TaskService {

    private final TaskRepository taskRepository;
    private final TaskMapper taskMapper;

    public Page<TaskResponseDTO> getAllTasks(String status, String keyword, int page, int size) {
        Pageable pageable = PageRequest.of(page, size, Sort.by(Sort.Direction.DESC, "createdAt"));
        
        String finalStatus = (status != null && !status.trim().isEmpty()) ? status : null;
        String finalKeyword = (keyword != null && !keyword.trim().isEmpty()) ? keyword : null;
        
        Page<Task> tasks = taskRepository.findTasks(finalStatus, finalKeyword, pageable);

        return tasks.map(taskMapper::toResponseDTO);
    }

    public TaskResponseDTO createTask(TaskRequestDTO dto) {
        Task task = Task.builder()
                .title(dto.getTitle())
                .description(dto.getDescription())
                .status("PENDING")
                .build();

        Task savedTask = taskRepository.save(task);
        return taskMapper.toResponseDTO(savedTask);
    }

    public TaskResponseDTO updateTask(Long id, TaskRequestDTO dto) {
        Task task = taskRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Không tìm thấy công việc với ID: " + id));

        task.setTitle(dto.getTitle());
        task.setDescription(dto.getDescription());

        Task updatedTask = taskRepository.save(task);
        return taskMapper.toResponseDTO(updatedTask);
    }

    public TaskResponseDTO updateTaskStatus(Long id, String status) {
        Task task = taskRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Không tìm thấy công việc với ID: " + id));

        task.setStatus(status);

        Task updatedTask = taskRepository.save(task);
        return taskMapper.toResponseDTO(updatedTask);
    }

    public void deleteTask(Long id) {
        if (!taskRepository.existsById(id)) {
            throw new RuntimeException("Không tìm thấy công việc với ID: " + id);
        }
        taskRepository.deleteById(id);
    }
}