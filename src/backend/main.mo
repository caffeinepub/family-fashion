import Map "mo:core/Map";
import Array "mo:core/Array";
import Iter "mo:core/Iter";
import Principal "mo:core/Principal";

actor {
  type Product = {
    id : Nat;
    name : Text;
    category : Text;
    subcategory : Text;
    price : Nat;
    originalPrice : Nat;
    isNew : Bool;
    isSale : Bool;
    rating : Float;
    colorHex : Text;
  };

  type CartItem = {
    productId : Nat;
    quantity : Nat;
  };

  let products = [
    {
      id = 1;
      name = "Elegant Cotton Saree";
      category = "Ladies";
      subcategory = "Sarees";
      price = 499;
      originalPrice = 699;
      isNew = false;
      isSale = true;
      rating = 4.5;
      colorHex = "#F4E2D8";
    },
    {
      id = 2;
      name = "Stylish Kurti";
      category = "Ladies";
      subcategory = "Kurties";
      price = 699;
      originalPrice = 699;
      isNew = true;
      isSale = false;
      rating = 4.7;
      colorHex = "#FFC0CB";
    },
    {
      id = 3;
      name = "Bridal Lehenga";
      category = "Ladies";
      subcategory = "Lehengas";
      price = 2999;
      originalPrice = 3499;
      isNew = false;
      isSale = true;
      rating = 4.8;
      colorHex = "#FFD700";
    },
    {
      id = 4;
      name = "Salwar Suit Set";
      category = "Ladies";
      subcategory = "Salwar Suits";
      price = 899;
      originalPrice = 1099;
      isNew = true;
      isSale = false;
      rating = 4.6;
      colorHex = "#ADD8E6";
    },
    {
      id = 5;
      name = "Designer Blouse";
      category = "Ladies";
      subcategory = "Blouses";
      price = 399;
      originalPrice = 499;
      isNew = false;
      isSale = true;
      rating = 4.4;
      colorHex = "#FFB6C1";
    },
    {
      id = 6;
      name = "Classic Formal Shirt";
      category = "Men";
      subcategory = "Shirts";
      price = 799;
      originalPrice = 899;
      isNew = false;
      isSale = true;
      rating = 4.3;
      colorHex = "#0000FF";
    },
    {
      id = 7;
      name = "Traditional Kurta";
      category = "Men";
      subcategory = "Kurta";
      price = 999;
      originalPrice = 1099;
      isNew = true;
      isSale = false;
      rating = 4.7;
      colorHex = "#FFA500";
    },
    {
      id = 8;
      name = "Men's Dhoti";
      category = "Men";
      subcategory = "Dhoti";
      price = 599;
      originalPrice = 699;
      isNew = false;
      isSale = true;
      rating = 4.2;
      colorHex = "#FFFFFF";
    },
    {
      id = 9;
      name = "Formal Trousers";
      category = "Men";
      subcategory = "Trousers";
      price = 1199;
      originalPrice = 1399;
      isNew = true;
      isSale = false;
      rating = 4.5;
      colorHex = "#808080";
    },
    {
      id = 10;
      name = "Kids' Frock";
      category = "Kids";
      subcategory = "Frocks";
      price = 299;
      originalPrice = 399;
      isNew = true;
      isSale = false;
      rating = 4.8;
      colorHex = "#FFDAB9";
    },
    {
      id = 11;
      name = "Kids' T-Shirt";
      category = "Kids";
      subcategory = "T-Shirts";
      price = 399;
      originalPrice = 499;
      isNew = false;
      isSale = true;
      rating = 4.6;
      colorHex = "#90EE90";
    },
    {
      id = 12;
      name = "School Uniform Set";
      category = "Kids";
      subcategory = "School Uniform";
      price = 599;
      originalPrice = 699;
      isNew = false;
      isSale = true;
      rating = 4.9;
      colorHex = "#000080";
    },
  ];

  let carts = Map.empty<Principal, [CartItem]>();

  public query ({ caller }) func getAllProducts() : async [Product] {
    products;
  };

  public query ({ caller }) func getProductsByCategory(category : Text) : async [Product] {
    let filteredProducts = products.filter(
      func(product) {
        product.category == category;
      }
    );
    filteredProducts;
  };

  public query ({ caller }) func getFeaturedProducts() : async [Product] {
    let featuredProducts = products.sliceToArray(0, 5 : Nat);
    featuredProducts;
  };

  public query ({ caller }) func getNewArrivals() : async [Product] {
    let newArrivals = products.filter(
      func(product) {
        product.isNew;
      }
    );
    newArrivals;
  };

  public query ({ caller }) func getSaleProducts() : async [Product] {
    let saleProducts = products.filter(
      func(product) {
        product.isSale;
      }
    );
    saleProducts;
  };

  public shared ({ caller }) func addToCart(productId : Nat, quantity : Nat) : async () {
    let currentCart = switch (carts.get(caller)) {
      case (?items) { items };
      case (null) { [] };
    };

    let filteredCart = currentCart.filter(
      func(item) {
        item.productId != productId;
      }
    );

    let newItem = {
      productId;
      quantity;
    };

    carts.add(caller, [newItem].concat(filteredCart));
  };

  public shared ({ caller }) func removeFromCart(productId : Nat) : async () {
    let currentCart = switch (carts.get(caller)) {
      case (?items) { items };
      case (null) { [] };
    };

    let newCart = currentCart.filter(
      func(item) {
        item.productId != productId;
      }
    );

    carts.add(caller, newCart);
  };

  public query ({ caller }) func getCart() : async [CartItem] {
    switch (carts.get(caller)) {
      case (?items) { items };
      case (null) { [] };
    };
  };

  public shared ({ caller }) func clearCart() : async () {
    carts.remove(caller);
  };

  public query ({ caller }) func getCartItemCount() : async Nat {
    switch (carts.get(caller)) {
      case (?items) {
        items.size();
      };
      case (null) {
        0;
      };
    };
  };
};
