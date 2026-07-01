package com.hotel.hotel_backend.controller;

import com.hotel.hotel_backend.service.ReportService;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/reports")
@CrossOrigin("*")
public class ReportController {

    private final ReportService reportService;

    public ReportController(
            ReportService reportService
    ) {

        this.reportService =
                reportService;
    }

    @GetMapping("/dashboard")
    public Map<String, Object> getDashboardData() {

        return reportService
                .getDashboardData();

    }
}