package com.zyraback.main.utils;

import com.google.gson.Gson;
import com.google.gson.reflect.TypeToken;
import spark.Request;
import spark.Response;

import java.io.*;
import java.lang.reflect.Type;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.*;
import java.util.concurrent.ConcurrentHashMap;

public class StatsManager {
    private static final String STATS_FILE = "stats.json";
    private static final Gson gson = new Gson();
    private static ConcurrentHashMap<String, Long> dailyVisitors = new ConcurrentHashMap<>();
    
    private static Map<String, Object> loadStats() {
        try (FileReader reader = new FileReader(STATS_FILE)) {
            Type type = new TypeToken<Map<String, Object>>(){}.getType();
            return gson.fromJson(reader, type);
        } catch (Exception e) {
            return new HashMap<>() {{
                put("totalVisitors", 0L);
                put("uniqueVisitors", new HashSet<>());
                put("visits", new ArrayList<>());
            }};
        }
    }
    
    private static void saveStats(Map<String, Object> stats) {
        try (FileWriter writer = new FileWriter(STATS_FILE)) {
            gson.toJson(stats, writer);
        } catch (IOException e) {
            e.printStackTrace();
        }
    }
    
    public static Object recordVisitor(Request req, Response res) {
        res.type("application/json");
        
        Map<String, Object> stats = loadStats();
        long totalVisitors = ((Number) stats.getOrDefault("totalVisitors", 0)).longValue() + 1;
        
        @SuppressWarnings("unchecked")
        List<Map<String, String>>