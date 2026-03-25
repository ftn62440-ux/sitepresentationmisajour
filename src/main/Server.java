package com.zyraback.main;

import com.zyraback.main.views.HomeHandler;
import com.zyraback.main.views.AdminHandler;
import com.zyraback.main.utils.StatsManager;
import com.zyraback.main.utils.AuthManager;
import static spark.Spark.*;

public class Server {
    public static void main(String[] args) {
        // Port pour Render
        port(Integer.parseInt(System.getenv("PORT") != null ? System.getenv("PORT") : "8080"));
        
        // CORS
        options("/*", (request, response) -> {
            String accessControlRequestHeaders = request.headers("Access-Control-Request-Headers");
            if (accessControlRequestHeaders != null) {
                response.header("Access-Control-Allow-Headers", accessControlRequestHeaders);
            }
            response.header("Access-Control-Allow-Methods", "GET,PUT,POST,DELETE,OPTIONS");
            response.header("Access-Control-Allow-Origin", "*");
            return "OK";
        });
        
        before((request, response) -> response.header("Access-Control-Allow-Origin", "*"));
        
        // Routes principales
        get("/", HomeHandler::serveHome);
        get("/admin.html", AdminHandler::serveAdmin);
        
        // API Stats
        post("/api/stats/visitor", StatsManager::recordVisitor);
        get("/api/stats", StatsManager::getStats);
        
        // API Admin (protégée)
        before("/api/admin/*", AuthManager::checkAdminRole);
        post("/api/admin/reset-stats", AdminHandler::resetStats);
        post("/api/admin/broadcast", AdminHandler::sendBroadcast);
        post("/api/admin/add-user", AdminHandler::addUser);
        
        // Serve static files
        staticFiles.location("/public");
        staticFiles.expireTime(600);
        
        System.out.println("🚀 Zyra Back Server démarré sur le port " + port());
    }
}