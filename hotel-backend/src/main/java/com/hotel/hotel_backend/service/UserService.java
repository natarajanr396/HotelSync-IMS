package com.hotel.hotel_backend.service;

import com.hotel.hotel_backend.entity.User;
import com.hotel.hotel_backend.repository.UserRepository;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

@Service
public class UserService {

    private final UserRepository userRepository;

    public UserService(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    /* =========================
       GET ALL USERS
    ========================= */

    public List<User> getAllUsers() {
        return userRepository.findAll();
    }

    /* =========================
       GET USER BY USERNAME
    ========================= */

    public User getUserByUsername(String username) {

        Optional<User> user =
                userRepository.findByUsername(username);

        return user.orElse(null);
    }

    /* =========================
       REGISTER USER
    ========================= */

    public User registerUser(User user) {

        if (userRepository.existsByUsername(user.getUsername())) {
            throw new RuntimeException("Username already exists");
        }

        user.setRole("User");
        user.setStatus("Pending");
        user.setCreatedDate(LocalDate.now());

        user.setApprovedBy(null);
        user.setApprovedDate(null);

        user.setDashboard(false);
        user.setInventory(false);
        user.setStockIn(false);
        user.setStockOut(false);
        user.setPurchaseOrder(false);
        user.setVendors(false);
        user.setReports(false);
        user.setUserManagement(false);
        user.setBackupRestore(false);

        return userRepository.save(user);
    }

    /* =========================
       LOGIN
    ========================= */

    public User login(String username, String password) {

        Optional<User> optionalUser =
                userRepository.findByUsername(username);

        if (optionalUser.isEmpty()) {
            return null;
        }

        User user = optionalUser.get();

        if (!user.getPassword().equals(password)) {
            return null;
        }

        return user;
    }

    /* =========================
       SAVE / UPDATE USER

       (Used by your current
       UserManagement.jsx)
    ========================= */

    public User saveUser(User user) {

        return userRepository.save(user);

    }

    /* =========================
       DELETE USER
    ========================= */

    public void deleteUser(Long id) {

        userRepository.deleteById(id);

    }

}