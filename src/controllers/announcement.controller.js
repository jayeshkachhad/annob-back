

import Announcement from "../models/Announcement.js";

export const saveAnnouncement = async (req, res) => {
  try {

    const { shopId, shopDomain } = req.user;

    const {
      shopName,
      announcementText,
      backgroundColor,
      textColor,
      enabled
    } = req.body;

    console.log("Body Data for Bar...", req.body)

    const announcement = await Announcement.findOneAndUpdate(
      { shopId },
      {
        shopDomain,
        shopName,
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

    res.json({
      success: true,
      data: announcement
    });

  } catch (err) {

    console.error(err);

    res.status(500).json({
      success: false,
      message: "Server Error"
    });

  }
};


export const getAnnouncement = async (req, res) => {

  try {

    const { shopId } = req.user;

    console.log("Gettiing Bar for...", shopId)

    const announcement = await Announcement.findOne({
      shopId
    });

    res.json({
      success: true,
      data: announcement
    });

  } catch (err) {

    res.status(500).json({
      success: false,
      message: "Server Error"
    });

  }

};


export const deleteAnnouncement = async (req, res) => {

  try {

    const { shopId } = req.user;

    console.log("Deliting Bar For Shop ...", shopId);

    await Announcement.deleteOne({
      shopId
    });

    res.json({
      success: true
    });

  } catch (err) {

    res.status(500).json({
      success: false
    });

  }

};