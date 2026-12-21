package jp.co.developersb.entity.chapter7_entity;

import jakarta.persistence.*;

@Entity
@Table(name = "app_user7")
public class AppUser7 {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, unique = true)
    private String username;

    @Column(nullable = false)
    private String password;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private Role7 role;

    public AppUser7() {
    }

    public AppUser7(String username, String password, Role7 role) {
        this.username = username;
        this.password = password;
        this.role = role;
    }

    public Long getId() {
        return id;
    }

    public String getUsername() {
        return username;
    }

    public String getPassword() {
        return password;
    }

    public Role7 getRole() {
        return role;
    }
}

