actor {
  type ShopInfo = {
    name : Text;
    address : Text;
    whatsappNumber : Text;
  };

  let shopInfo : ShopInfo = {
    name = "DS Enterprises";
    address = "Kaspate Vasti Park, Wakad, Pune";
    whatsappNumber = "8888777732";
  };

  public query ({ caller }) func getShopInfo() : async ShopInfo {
    shopInfo;
  };
};
