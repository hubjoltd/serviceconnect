import type { Express } from "express";
import { createServer, type Server } from "http";
import { enquirySchema } from "@shared/schema";
import { fromZodError } from "zod-validation-error";

export async function registerRoutes(app: Express): Promise<Server> {
  // Enquiry submission endpoint
  app.post("/api/enquiry", async (req, res) => {
    try {
      const validatedData = enquirySchema.parse(req.body);
      
      // Log the enquiry (in production, this could send an email or notification)
      console.log("New enquiry received:", validatedData);
      
      // Return success response
      // Note: We don't store the data anywhere (privacy-focused)
      res.json({
        success: true,
        message: "Thank you for your enquiry. We'll get back to you soon!",
      });
    } catch (error: any) {
      if (error.name === "ZodError") {
        const validationError = fromZodError(error);
        return res.status(400).json({
          success: false,
          message: validationError.message,
        });
      }
      
      console.error("Error processing enquiry:", error);
      res.status(500).json({
        success: false,
        message: "Failed to submit enquiry. Please try again.",
      });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
