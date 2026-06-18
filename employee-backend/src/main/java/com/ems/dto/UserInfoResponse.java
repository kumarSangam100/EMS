package com.ems.dto;

import com.ems.model.Role;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.Setter;

public class UserInfoResponse {
    private Long id;
    private String fullName;
    private String email;
    private Role role;

    public UserInfoResponse(Long id, String fullName, String email, Role role) {
        this.id = id;
        this.fullName = fullName;
        this.email = email;
        this.role = role;
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getFullName() { return fullName; }
    public void setFullName(String fullName) { this.fullName = fullName; }

    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = email; }

    public Role getRole() { return role; }
    public void setRole(Role role) { this.role = role; }
}
