package com.hotel.hotel_backend.controller;

import com.hotel.hotel_backend.service.BackupService;

import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/backup")
@CrossOrigin("*")
public class BackupController {

    private final BackupService backupService;

    public BackupController(
            BackupService backupService
    ) {

        this.backupService =
                backupService;
    }

    @GetMapping("/export")
    public Map<String, Object> exportBackup() {

        return backupService
                .exportBackup();

    }
}