import Session from "../models/Session.js";
import { generateToken } from "../services/jwt.service.js";

export const registerSession = async (req, res) => {
  try {
    const {
      shopId,
      shopDomain,
      shopName,
      accessToken,
      scopes = [],
    } = req.body;

    console.log("Session Req Body", req.body);

    if (!shopId || !shopDomain || !shopName || !accessToken) {
      return res.status(400).json({
        success: false,
        message: "Missing required fields",
      });
    }

    const session = await Session.findOneAndUpdate(
      { shopId },
      {
        shopDomain,
        shopName,
        accessToken,
        scopes,
        isActive: true,
      },
      {
        new: true,
        upsert: true,
      }
    );

    const token = generateToken({
      shopId: session.shopId,
      shopDomain: session.shopDomain,
    });

    return res.status(200).json({
      success: true,
      token,
      session,
    });
  } catch (err) {
    console.error(err);

    return res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};