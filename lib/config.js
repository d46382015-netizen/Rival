const RIVAL_CONFIG = {
  product: "Rival.io",
  creator: "Dakota Lee Jonsgaard",
  copyright: "© Dakota Lee Jonsgaard",
  positioning: "Autonomous Venture Operating System",
  plans: [
    { id:"free", name:"Free", price:0, promise:"Get discovered", leads:3 },
    { id:"starter", name:"Starter", price:49, promise:"Get customers", leads:25 },
    { id:"growth", name:"Growth", price:199, promise:"Grow automatically", leads:"Unlimited" },
    { id:"pro", name:"Pro", price:499, promise:"Dominate your market", leads:"Priority" },
    { id:"enterprise", name:"Enterprise", price:999, promise:"Scale your business", leads:"Custom" }
  ]
};
module.exports = { RIVAL_CONFIG };
