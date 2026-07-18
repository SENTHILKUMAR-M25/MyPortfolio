const mongoose = require("mongoose");

const moduleSchema = new mongoose.Schema({
  title: String,
  features: [String],
  tech: [String]
}, { _id: false });

const projectSchema = new mongoose.Schema(
  {
    slug: {
      type: String,
      required: true,
      unique: true,
      index: true
    },

    title: String,
    shortDesc: String,
    detailedDesc: String,
    category: String,

    modules: {
      type: Map,
      of: moduleSchema
    },

    roles: [String],
    authentication: [String],

    techStack: {
      frontend: [String],
      backend: [String],
      database: [String],
      aiModel: [String],
      payment: [String],
      apiIntegration: [String],
      tooling: [String],
      stateManagement: [String],
      visualization: [String]
    },

    uiHighlights: [String],
    businessLogicSimulation: [String],
    targetUsers: [String],
    futureEnhancements: [String],

    image: String,

    thumbnail: {
      url: { type: String, default: "" },
      publicId: { type: String, default: "" }
    },

    liveDemo: String,
    github: String
  },
  { timestamps: true }
);

module.exports = mongoose.model("Project", projectSchema);
