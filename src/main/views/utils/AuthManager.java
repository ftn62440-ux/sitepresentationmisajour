package com.zyraback.main.utils;

import spark.Request;
import spark.Response;
import spark.HaltException;

public class AuthManager {
    private static final String ADMIN_ROLE_ID = System.getenv("ADMIN_ROLE");
    
    public static void checkAdminRole(Request req, Response res) throws HaltException {
        String authHeader = req.headers("Authorization");
        String queryRole = req.queryParams("role");
        
        // Vérification simple (à améliorer avec JWT en prod)
        if (queryRole == null || !queryRole.equals(ADMIN_ROLE_ID)) {
            res.status(403);
            halt(403, "{\"error\": \"Accès refusé. Rôle admin requis.\"}");
        }
        
        // Vérification token (optionnel)
        if (authHeader == null || !authHeader.startsWith("Bearer ")) {
            res.status(401);
            halt(401, "{\"error\": \"Token d'authentification requis.\"}");
        }
    }
}