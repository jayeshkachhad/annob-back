import Announcement from "../models/Announcement.js";

export const saveAnnouncement = async (req, res) => {
    try {

        const { shopId } = req.user;

        const {
            announcementText,
            backgroundColor,
            textColor,
            enabled
        } = req.body;

        console.log("save announcement data body ... ", req.body);

        if (
            !announcementText ||
            !backgroundColor ||
            !textColor ||
            enabled === undefined
        ) {
            return res.status(400).json({
                success: false,
                message: "Required fields are missing."
            });
        }


        const announcement = await Announcement.findOneAndUpdate(
            {
                shopId
            },
            {
                announcementText,
                backgroundColor,
                textColor,
                enabled
            },
            {
                new: true,
                upsert: true
            }
        );

        return res.json({
            success: true,
            data: announcement
        });

    } catch (err) {

        console.error(err);

        return res.status(500).json({
            success: false,
            error: err
        });

    }
};


export const getAnnouncement = async (req, res) => {

    try {

        const { shopId } = req.user;

        console.log("getting announcement for ...", shopId);

        const announcement = await Announcement.findOne({
            shopId
        });

        return res.json({
            success: true,
            data: announcement
        });

    } catch (err) {

        return res.status(500).json({
            success: false
        });

    }

};

export const deleteAnnouncement = async (req, res) => {

    try {

        const { shopId } = req.user;

        console.log("Deliting announcement for ...", shopId);

        await Announcement.deleteOne({
            shopId
        });

        return res.json({
            success: true
        });

    } catch (err) {

        return res.status(500).json({
            success: false
        });

    }

};