import static spark.Spark.*;

import com.google.gson.Gson;

import java.util.HashMap;
import java.util.Map;
import java.util.Random;

public class PredictionController {

    public static void main(String[] args) {

        port(8080);

        // Enable CORS
        options("/*", (request, response) -> {

            String accessControlRequestHeaders =
                    request.headers("Access-Control-Request-Headers");

            if (accessControlRequestHeaders != null) {
                response.header(
                        "Access-Control-Allow-Headers",
                        accessControlRequestHeaders
                );
            }

            String accessControlRequestMethod =
                    request.headers("Access-Control-Request-Method");

            if (accessControlRequestMethod != null) {
                response.header(
                        "Access-Control-Allow-Methods",
                        accessControlRequestMethod
                );
            }

            return "OK";
        });

        before((request, response) -> {
            response.header("Access-Control-Allow-Origin", "*");
        });

        post("/predict", (req, res) -> {

            Gson gson = new Gson();

           Map<?, ?> tempMap =
        gson.fromJson(req.body(), Map.class);

String stock = tempMap.get("stock").toString();
            

            double predictedPrice =
                    100 + new Random().nextDouble() * 400;

            Map<String, Object> response =
                    new HashMap<>();

            response.put("stock", stock);

            response.put(
                    "predictedPrice",
                    Math.round(predictedPrice * 100.0) / 100.0
            );

            res.type("application/json");

            return gson.toJson(response);
        });

        init();

        awaitInitialization();

        System.out.println("=================================");
        System.out.println("SERVER RUNNING ON PORT 8080");
        System.out.println("=================================");

        // Keep program alive forever
        while (true) {
            try {
                Thread.sleep(1000);
            } catch (Exception e) {
                e.printStackTrace();
            }
        }
    }
}