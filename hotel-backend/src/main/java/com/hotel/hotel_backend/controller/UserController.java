package com.hotel.hotel_backend.controller;

import com.hotel.hotel_backend.entity.User;
import com.hotel.hotel_backend.service.UserService;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/users")
@CrossOrigin("*")
public class UserController {

    private final UserService userService;

    public UserController(UserService userService) {
        this.userService = userService;
    }

    /* =========================
       GET ALL USERS
    ========================= */

    @GetMapping
    public List<User> getAllUsers() {
        return userService.getAllUsers();
    }

    /* =========================
       GET USER BY USERNAME
    ========================= */

    @GetMapping("/{username}")
    public User getUserByUsername(
            @PathVariable String username
    ) {
        return userService.getUserByUsername(username);
    }

    /* =========================
       REGISTER USER
    ========================= */

    @PostMapping("/register")
    public User registerUser(
            @RequestBody User user
    ) {
        return userService.registerUser(user);
    }

    /* =========================
       LOGIN USER
    ========================= */

    @PostMapping("/login")
    public User loginUser(
            @RequestBody Map<String, String> loginData
    ) {

        String username = loginData.get("username");
        String password = loginData.get("password");

        return userService.login(username, password);
    }

    /* =========================
       SAVE / UPDATE USER

       Used by current
       UserManagement.jsx
    ========================= */

    @PostMapping
    public User saveUser(
            @RequestBody User user
    ) {
        return userService.saveUser(user);
    }

    /* =========================
       DELETE USER
    ========================= */

    @DeleteMapping("/{id}")
    public void deleteUser(
            @PathVariable Long id
    ) {
        userService.deleteUser(id);
    }

}