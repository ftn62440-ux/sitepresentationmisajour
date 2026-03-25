package com.zyraback.main.views;

import com.zyraback.main.utils.StatsManager;
import spark.Request;
import spark.Response;
import spark.Route;

import java.nio.file.Files;
import java.nio.file.Paths;
import java.util.Map;

public class AdminHandler {
    
    public static Object serveAdmin(Request req, Response res) {
        // Redirection vers login admin ou vérification
        String role = req.queryParams("role");
        if (role == null || !role.equals(System.getenv("ADMIN_ROLE"))) {
            res.redirect("/index.html");
            return "";
        }
        try {
            return Files.readString(Paths.get("public/admin.html"));
        } catch (Exception e) {
            res.status(404);
            return "Admin page not found";
        }
    }
    
    public static Object resetStats(Request req, Response res) {
        res.type("application/json");
        StatsManager.resetStats();
        return Map.of("success", true, "message", "Statistiques réinitialisées");
    }
    
public static Object sendBroadcast(Request req, Response res) {
        res.type("application/json");
        // Ici tu peux intégrer Discord webhook
        String message = req.queryParams("message");
        System.out.println("📢 Broadcast: " + message);
        return Map.of("success", true, "message", "Broadcast envoyé");
    }

    public static Object addUser(Request req, Response res) {
        res.type("application/json");
        AuthManager.checkAdminRole(req, res);
        
        String discordId = req.queryParams("discordId");
        String role = req.queryParams("role");
        String durationStr = req.queryParams("duration");
        
        if (discordId == null || role == null || durationStr == null) {
            res.status(400);
            return Map.of("error", "Champs manquants");
        }
        
        int duration = Integer.parseInt(durationStr);
        System.out.println("➕ Ajout user: " + discordId + " rôle:" + role + " durée:" + duration + "j");
        
        // TODO: Intégrer Discord bot API ici
        // Ex: restApplication.getGuildById(GUILD_ID).getMemberById(discordId).addRole(ROLE_ID, Instant.now().plus(Duration.ofDays(duration))).queue();
        
        return Map.of("success", true, "message", "User ajouté: " + discordId);
    }
}