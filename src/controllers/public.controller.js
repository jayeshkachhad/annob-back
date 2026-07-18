import Announcement from "../models/Announcement.js";
import Session from "../models/Session.js";

export const getPublicAnnouncement = async (req, res) => {
    try {

        const shopDomain = req.query.shop;

        if (!shopDomain) {
            return res.status(400).json({
                success: false,
                message: "Shop domain is required"
            });
        }

        const session = await Session.findOne({
            shopDomain,
            isActive: true
        });

        if (!session) {
            return res.status(404).json({
                success: false,
                message: "Shop not found"
            });
        }

        const announcement = await Announcement.findOne({
            shopId: session.shopId
        });

        if (!announcement) {
            return res.json({
                success: true,
                data: {
                    enabled: false,
                    announcementText: "",
                    backgroundColor: "#FF0000FF",
                    textColor: "#FFFFFFFF"
                }
            });
        }

        return res.json({
            success: true,
            data: {
                enabled: announcement.enabled,
                announcementText: announcement.announcementText,
                backgroundColor: announcement.backgroundColor,
                textColor: announcement.textColor
            }
        });

    } catch (err) {

        console.error(err);

        return res.status(500).json({
            success: false,
            message: "Internal Server Error"
        });

    }
};