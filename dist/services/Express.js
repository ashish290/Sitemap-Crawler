import crawlerRoutes from "../routes/crawlerRoutes.js";
export default async (app) => {
    try {
        app.use("/api", crawlerRoutes);
    }
    catch (error) {
        console.log("Express Error:", error);
    }
};
