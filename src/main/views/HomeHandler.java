package com.zyraback.main.views;

import spark.Request;
import spark.Response;
import spark.Route;

import java.nio.file.Files;
import java.nio.file.Paths;

public class HomeHandler {
    
    public static Object serveHome(Request req, Response res) {
        res.redirect("/index.html");
        return "";
    }
}