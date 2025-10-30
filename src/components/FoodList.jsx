import { useParams, useNavigate } from "react-router-dom";
import { useState } from "react";
import images from "../assets/images";
import "./FoodList.css";
import { useWishlist } from "../context/WishlistContext";
import { useCart } from "../context/CartContext";


function FoodList() {
  const { category } = useParams();
  const [startIndex, setStartIndex] = useState(0);
  const [quantities, setQuantities] = useState({});
  const navigate = useNavigate();
  const { wishlist, addToWishlist, removeFromWishlist } = useWishlist();

  const {
    cart,
    addToCart,
    removeFromCart,
    incrementQuantity,
    decrementQuantity,
  } = useCart();
  const handleAdd = (food) => {
    addToCart(food); // cart context will handle quantity internally
  };

  const increment = (food) => {
    incrementQuantity(food.name);
  };

  const decrement = (food) => {
    decrementQuantity(food.name);
  };

  const getQuantity = (foodName) => {
    const item = cart.find((f) => f.name === foodName);
    return item ? item.quantity : 0;
  };

  const isInWishlist = (itemName) => {
    return wishlist.some((item) => item.name === itemName);
  };

  const itemsPerPage = 4;
  const cardWidth = 220;
  const cardGap = 40;

  const foodData = {
    indian: [
      {
        name: "Butter Chicken",
        img: images.indian.butterChicken,
        desc: "Tender chicken simmered in a creamy tomato-butter gravy, mildly spiced and rich in flavor. 🍗🥘✨",
        price: 350,
        rating: 4,
      },
      {
        name: "Paneer Tikka",
        img: images.indian.paneerTikka,
        desc: "Soft cubes of paneer marinated in spices and roasted in a clay oven for a smoky delight. 🧀🔥✨",
        price: 220,
        rating: 5,
      },
      {
        name: "Dosa",
        img: images.indian.dosa,
        desc: "A crispy, golden South Indian delight served with chutney and sambar.” 🌿✨",
        price: 80,
        rating: 4,
      },
      {
        name: "Vada Pav",
        img: images.indian.pav,
        desc: "Spicy potato fritter tucked in a soft pav with chutneys.” 🌶🍔✨",
        price: 40,
        rating: 4,
      },
      {
        name: "South Indian Meals",
        img: images.indian.meals,
        desc: "A wholesome South Indian thali with rice, curries, sambar, rasam, and a variety of traditional sides.” 🍛🌿✨",
        price: 150,
        rating: 4,
      },
      {
        name: "Chicken Kabab",
        img: images.indian.kabab,
        desc: "Juicy, smoky, and perfectly spiced skewers grilled to perfection.” 🔥🍢✨",
        price: 180,
        rating: 4,
      },
      {
        name: "Chicken Biriyani",
        img: images.indian.biriyani,
        desc: "A fragrant medley of basmati rice, spices, and tender meat cooked to perfection.” 🍗🍚✨",
        price: 220,
        rating: 4,
      },
      {
        name: "Chicken Tikka",
        img: images.indian.tikka,
        desc: "Tender chicken chunks marinated in spices and grilled to smoky perfection.” 🔥🍗✨",
        price: 200,
        rating: 4,
      },
      {
        name: "Chicken Tandoori",
        img: images.indian.tandoori,
        desc: "Clay-oven roasted delicacy, marinated with yogurt and spices for a smoky flavor.” 🔥🥘✨",
        price: 250,
        rating: 4,
      },
      {
        name: "Neer Dosa",
        img: images.indian.neerdosa,
        desc: "Soft, thin rice crêpes that melt in your mouth, a coastal Karnataka specialty.” 🌊🥞✨",
        price: 90,
        rating: 4,
      },
      {
        name: "Udupi buns",
        img: images.indian.buns,
        desc: "Sweet, fluffy banana puris with a soft inside and golden crisp outside.” 🍌🍩✨",
        price: 70,
        rating: 4,
      },
      {
        name: "Idli",
        img: images.indian.idli,
        desc: "Soft, fluffy steamed rice cakes served with chutney and sambar.” 🍚🥥✨",
        price: 60,
        rating: 4,
      },
      {
        name: "Kesri bath",
        img: images.indian.bath,
        desc: "A rich semolina dessert cooked with ghee, saffron, and a touch of sweetness.” ✨🍯🍮",
        price: 80,
        rating: 4,
      },
      {
        name: "Tomato Rice",
        img: images.indian.tomato,
        desc: "Tangy, spiced rice flavored with ripe tomatoes and aromatic herbs.” 🍅🍚✨",
        price: 75,
        rating: 4,
      },
      {
        name: "Vada",
        img: images.indian.vada,
        desc: "Golden, crispy fritters with a soft, savory center—perfect with chutney and sambar.” 🍩🌿✨",
        price: 60,
        rating: 4,
      },
      {
        name: "Baje",
        img: images.indian.baje,
        desc: "Crispy outside, soft and fluffy inside—Mangalore’s favorite teatime fritters.” 🍵✨",
        price: 50,
        rating: 4,
      },
    ],
    chinese: [
      {
        name: "Noodles",
        img: images.chinese.noodles,
        desc: "Stir-fried noodles with veggies and soy sauce.",
        price: 180,
        rating: 4,
      },
      {
        name: "Manchurian",
        img: images.chinese.manchurian,
        desc: "Crispy veggie balls in tangy Chinese gravy.",
        price: 160,
        rating: 5,
      },
      {
        name: "Dumplings",
        img: images.chinese.dumplings,
        desc: "Sweet and soft.",
        price: 120,
        rating: 4,
      },
      {
        name: "Spring Roll",
        img: images.chinese.spring,
        desc: "Crispy snack.",
        price: 120,
        rating: 4,
      },
      {
        name: " Fried Rice",
        img: images.chinese.rice,
        desc: "Steamed rice.",
        price: 120,
        rating: 4,
      },
      {
        name: "Soup",
        img: images.chinese.soup,
        desc: "Tasty hot soup.",
        price: 120,
        rating: 4,
      },
      {
        name: "Tofu",
        img: images.chinese.tofu,
        desc: "Tasty and crunchy tofu.",
        price: 120,
        rating: 4,
      },
      {
        name: "Duck",
        img: images.chinese.duck,
        desc: "Tasty hot crispy.",
        price: 120,
        rating: 4,
      },
      {
        name: "Pork",
        img: images.chinese.pork,
        desc: "Tasty hot crispy.",
        price: 620,
        rating: 4,
      },
      {
        name: "Stinky",
        img: images.chinese.stinky,
        desc: "Tasty hot crispy.",
        price: 1320,
        rating: 4,
      },
      {
        name: "Hot",
        img: images.chinese.hot,
        desc: "Tasty hot smoothy.",
        price: 620,
        rating: 4,
      },
      {
        name: "Mala",
        img: images.chinese.mala,
        desc: "Tasty hot smoothy.",
        price: 620,
        rating: 4,
      },
      {
        name: "Sesame Toast",
        img: images.chinese.sesame,
        desc: "Crispy fried bread topped with a savory sesame and meat paste.",
        price: 620,
        rating: 4,
      },
      {
        name: "Egg Tarts",
        img: images.chinese.egg,
        desc: "Buttery pastry filled with smooth, creamy egg custard.",
        price: 620,
        rating: 4,
      },
      {
        name: "Wontons",
        img: images.chinese.wontons,
        desc: "Delicate dumplings filled with meat or vegetables, steamed or fried.",
        price: 620,
        rating: 4,
      },
      {
        name: "Scallion Pancakes",
        img: images.chinese.scallion,
        desc: "Flaky, pan-fried flatbread layered with scallions and seasoning.",
        price: 620,
        rating: 4,
      },
    ],
    italian: [
      {
        name: "Caprese Salad",
        img: images.italian.Caprese,
        desc: "Fresh tomato, mozzarella, basil.",
        price: 180,
        rating: 4,
      },
      {
        name: "Panna Cotta",
        img: images.italian.Panna,
        desc: "Italian dessert with cream.",
        price: 180,
        rating: 4,
      },
      {
        name: "Tiramisu",
        img: images.italian.Tiramisu,
        desc: "Coffee-flavored dessert.",
        price: 180,
        rating: 4,
      },
      {
        name: "Arancini",
        img: images.italian.Arancini,
        desc: "Fried rice balls.",
        price: 180,
        rating: 4,
      },
      {
        name: "Cannoli",
        img: images.italian.Cannoli,
        desc: "Sweet pastry dessert.",
        price: 180,
        rating: 4,
      },
      {
        name: "Bruschetta",
        img: images.italian.Bruschetta,
        desc: "Grilled bread with toppings.",
        price: 180,
        rating: 4,
      },
      {
        name: "Pizza",
        img: images.italian.pizza,
        desc: "Grilled bread with toppings.",
        price: 180,
        rating: 4,
      },
      {
        name: "Ravioli",
        img: images.italian.ravoli,
        desc: "Tasty hot smoothy.",
        price: 620,
        rating: 4,
      },
      {
        name: "Gnocchi",
        img: images.italian.gno,
        desc: "Tasty hot smoothy.",
        price: 620,
        rating: 4,
      },
      {
        name: "Lasagna",
        img: images.italian.lasagna,
        desc: "Tasty hot smoothy.",
        price: 620,
        rating: 4,
      },
      {
        name: "Tagliatelle Bolognese",
        img: images.italian.bolo,
        desc: "Tasty hot smoothy.",
        price: 620,
        rating: 4,
      },
      {
        name: "Focaccia",
        img: images.italian.foca,
        desc: "Tasty hot smoothy.",
        price: 620,
        rating: 4,
      },
      {
        name: "Ribollita",
        img: images.italian.ribolita,
        desc: "A hearty Tuscan bread and vegetable soup, simmered until rich and comforting 🥣🍞.",
        price: 620,
        rating: 4,
      },
      {
        name: "Saltimbocca",
        img: images.italian.saltimbocca,
        desc: "Tender veal or chicken topped with prosciutto and sage, cooked in a buttery wine sauce. 🥩🍷",
        price: 620,
        rating: 4,
      },
      {
        name: "Crostini",
        img: images.italian.crostini,
        desc: "Crunchy toasted bread topped with flavorful spreads, cheeses, or fresh vegetables. 🥖✨",
        price: 620,
        rating: 4,
      },
      {
        name: "Panettone",
        img: images.italian.panettone,
        desc: "A soft, airy Italian sweet bread filled with candied fruits and raisins, enjoyed during holidays. 🎄🍰",
        price: 620,
        rating: 4,
      },
    ],
    dessert: [
      {
        name: "Gulab Jamun",
        img: images.dessert.gulabJamun,
        desc: "Soft sweet balls in sugar syrup.",
        price: 120,
        rating: 4,
      },
      {
        name: "Jalebi",
        img: images.dessert.jalebi,
        desc: "Crispy sweet spirals.",
        price: 120,
        rating: 4,
      },
      {
        name: "Ice-cream",
        img: images.dessert.iceCream,
        desc: "Cold sweet treat.",
        price: 120,
        rating: 4,
      },
      {
        name: "Cake",
        img: images.dessert.cake,
        desc: "Soft and sweet.",
        price: 120,
        rating: 4,
      },
      {
        name: "Laddu",
        img: images.dessert.laddu,
        desc: "Traditional sweet balls.",
        price: 120,
        rating: 4,
      },
      {
        name: "Kaju katri Barfi",
        img: images.dessert.kaju,
        desc: "Cashew-based sweet.",
        price: 120,
        rating: 4,
      },
      {
        name: "Imarti",
        img: images.dessert.imati,
        desc: "Cashew-based sweet.",
        price: 120,
        rating: 4,
      },
      {
        name: "Malpua",
        img: images.dessert.malp,
        desc: "Cashew-based sweet.",
        price: 120,
        rating: 4,
      },
      {
        name: "Soan Papdi",
        img: images.dessert.papdi,
        desc: "Cashew-based sweet.",
        price: 120,
        rating: 4,
      },
      {
        name: "Rasgulla",
        img: images.dessert.rasgulla,
        desc: "Cashew-based sweet.",
        price: 120,
        rating: 4,
      },
      {
        name: "Chum Chum",
        img: images.dessert.chum,
        desc: "Cashew-based sweet.",
        price: 120,
        rating: 4,
      },
      {
        name: "Rajbhog",
        img: images.dessert.raj,
        desc: "Cashew-based sweet.",
        price: 120,
        rating: 4,
      },
      {
        name: "Mysore Pak",
        img: images.dessert.pak,
        desc: "Rich, melt-in-mouth sweet made with ghee, gram flour, and sugar.",
        price: 120,
        rating: 4,
      },
      {
        name: "Doodh Peda",
        img: images.dessert.peda,
        desc: "Soft milk-based delicacy, flavored with cardamom.",
        price: 120,
        rating: 4,
      },
      {
        name: "Puran Poli",
        img: images.dessert.holige,
        desc: "Sweet flatbread stuffed with jaggery and lentils.",
        price: 120,
        rating: 4,
      },
      {
        name: "Anarsa",
        img: images.dessert.anarsa,
        desc: "Crispy-sweet rice flour delight with jaggery and sesame.",
        price: 120,
        rating: 4,
      },
    ],
    seafood: [
      {
        name: "Prawns Ghee Roast",
        img: images.seafood.Prawns,
        desc: "Juicy prawns roasted in rich ghee with a fiery red masala, a Mangalorean favorite.",
        price: 450,
        rating: 4.5,
      },
      {
        name: "Crab Curry",
        img: images.seafood.Crab,
        desc: "Fresh crab simmered in a spicy coastal curry with coconut and spices.",
        price: 350,
        rating: 4,
      },
      {
        name: "Squid Ghee Roast",
        img: images.seafood.Squid,
        desc: "Tender squid roasted in rich ghee with a fiery Mangalorean spice blend.",
        price: 420,
        rating: 4,
      },
      {
        name: "Bangada Fry",
        img: images.seafood.Bangada,
        desc: "Fresh mackerel marinated with coastal spices and shallow-fried to crispy perfection",
        price: 200,
        rating: 3.5,
      },
      {
        name: "Anjal Tawa Fry",
        img: images.seafood.King,
        desc: "Juicy king fish marinated in spicy masala and seared on a hot tawa for a crisp",
        price: 700,
        rating: 4.5,
      },
      {
        name: "Pomfret Tawa Fry",
        img: images.seafood.Pomfret,
        desc: "marinated in spicy masala and seared on a hot tawa for a crisp",
        price: 800,
        rating: 4.5,
      },
      {
        name: "Lady Fish Fry",
        img: images.seafood.Lady,
        desc: "Masala and seared on a hot tawa for a crisp",
        price: 1000,
        rating: 4.5,
      },
      {
        name: "Silver Fish Fry",
        img: images.seafood.Silver,
        desc: "Masala and seared on a hot tawa for a crisp",
        price: 1000,
        rating: 5,
      },
      {
        name: "Nang Fish Fry",
        img: images.seafood.Nang,
        desc: "Masala and seared on a hot tawa for a crisp",
        price: 100,
        rating: 5,
      },
      {
        name: "Disco Masala Fry",
        img: images.seafood.disco,
        desc: "Masala and seared on a hot tawa for a crisp",
        price: 150,
        rating: 5,
      },
      {
        name: "Jalebi",
        img: images.seafood.tawa,
        desc: "Masala and seared on a hot tawa for a crisp",
        price: 100,
        rating: 5,
      },
      {
        name: "Lobster pepper Fry",
        img: images.seafood.lobster,
        desc: "Masala and seared on a hot tawa for a crisp",
        price: 500,
        rating: 5,
      },
       {
        name: "Kube Sukka",
        img: images.seafood.kube,
        desc: "Traditional Mangalorean delicacy with clams cooked in roasted coconut, spices, and curry leaves. 🐚🥥✨",
        price: 250,
        rating: 5,
      },
      {
        name: "Tuna Fry",
        img: images.seafood.tuna,
        desc: "Fresh tuna marinated with spices and pan-fried to a crispy, flavorful finish. 🐟🔥✨",
        price: 250,
        rating: 5,
      },
       {
        name: "Sardine Fry",
        img: images.seafood.sardine,
        desc: "A crunch that whispers ocean flavors. 🐟🔥✨",
        price: 150,
        rating: 5,
      },
       {
        name: "Malai Tikka",
        img: images.seafood.malai,
        desc: "A crunch that whispers ocean flavors. 🐟🔥✨",
        price: 180,
        rating: 4.5,
      },
    ],
    beverages: [
      {
        name: "Tea",
        img: images.beverages.Tea,
        desc: "A comforting brew of rich, aromatic leaves served hot and refreshing",
        price: 15,
        rating: 5,
      },
      {
        name: "Coffee",
        img: images.beverages.Cofee,
        desc: "Freshly brewed, bold and aromatic cup to energize your day",
        price: 25,
        rating: 4.5,
      },
      {
        name: "Lassi",
        img: images.beverages.Lassi,
        desc: "A refreshing, creamy yogurt-based drink served sweet or salted",
        price: 15,
        rating: 5,
      },
      {
        name: "Mojito",
        img: images.beverages.Mojito,
        desc: "A refreshing, creamy yogurt-based drink served sweet or salted",
        price: 155,
        rating: 3.5,
      },
      {
        name: "Smoothies",
        img: images.beverages.Smoothies,
        desc: "Thick, creamy blends of fresh fruits and yogurt, served chilled.",
        price: 15,
        rating: 5,
      },
      {
        name: "Lemonade",
        img: images.beverages.Lemon,
        desc: "A zesty, refreshing blend of lemon, sugar, and chilled water.",
        price: 15,
        rating: 5,
      },
      {
        name: "Mint Cooler",
        img: images.beverages.mint,
        desc: "A zesty, refreshing blend of lemon, sugar, and chilled water.",
        price: 15,
        rating: 5,
      },
      {
        name: "Blue Lagoon",
        img: images.beverages.wa,
        desc: "A zesty, refreshing blend of lemon, sugar, and chilled water.",
        price: 15,
        rating: 5,
      },
      {
        name: "Buttermilk",
        img: images.beverages.milk,
        desc: "A zesty, refreshing blend of lemon, sugar, and chilled water.",
        price: 15,
        rating: 5,
      },
      {
        name: "Hot Chocolate",
        img: images.beverages.choc,
        desc: "A zesty, refreshing blend of lemon, sugar, and chilled water.",
        price: 15,
        rating: 5,
      },
      {
        name: "Fresh Lime Soda",
        img: images.beverages.lime,
        desc: "A zesty, refreshing blend of lemon, sugar, and chilled water.",
        price: 15,
        rating: 5,
      },
      {
        name: "Watermelon Mojito",
        img: images.beverages.wa,
        desc: "A zesty, refreshing blend of lemon, sugar, and chilled water.",
        price: 15,
        rating: 5,
      },
      {
        name: "Badam Milk",
        img: images.beverages.badam,
        desc: "A rich, creamy drink made with milk, almonds, saffron, and cardamom, served warm or chilled. 🌸🥛",
        price: 15,
        rating: 5,
      },
      {
        name: "Sugar Cane",
        img: images.beverages.cane,
        desc: "A naturally sweet, refreshing drink pressed from fresh sugarcane, served chilled with a hint of lemon and ginger. 🌿🥤",
        price: 15,
        rating: 5,
      },
      {
        name: "Panakkam",
        img: images.beverages.panakam,
        desc: "A traditional South Indian festive drink made with jaggery, water, lemon, cardamom, and a touch of dry ginger, cooling and energizing. 🌿🥤",
        price: 15,
        rating: 5,
      },
      {
        name: "Jaljeera",
        img: images.beverages.wa,
        desc: "A tangy, spiced cumin-flavored drink made with lemon, mint, and black salt, perfect as a summer cooler or appetizer. 🌱🥤",
        price: 15,
        rating: 5,
      },
    ],
    mexican: [
      {
        name: "Chicken Tacos",
        img: images.mexican.tacos,
        desc: "Soft tortillas filled with spiced chicken, fresh veggies, and zesty salsa",
        price: 750,
        rating: 4,
      },
      {
        name: "Vegg Tacos",
        img: images.mexican.veggy,
        desc: "Soft tortillas filled with spiced chicken, fresh veggies, and zesty salsa",
        price: 150,
        rating: 4,
      },
      {
        name: "Fish Tacos",
        img: images.mexican.fish,
        desc: "Soft tortillas filled with crispy fish, fresh slaw, and a drizzle of zesty sauce",
        price: 750,
        rating: 4,
      },
      {
        name: "Chicken Burrito",
        img: images.mexican.chckn,
        desc: "A hearty wrap stuffed with spiced chicken, rice, beans, and fresh salsa",
        price: 750,
        rating: 4,
      },
      {
        name: "Cheese Quesadilla",
        img: images.mexican.chese,
        desc: "Golden grilled tortilla oozing with melted, gooey cheese.",
        price: 750,
        rating: 4,
      },
      {
        name: "Mole chicken",
        img: images.mexican.mole,
        desc: "Golden grilled tortilla oozing with melted, gooey cheese.",
        price: 850,
        rating: 4.5,
      },
      {
        name: "Alambre",
        img: images.mexican.alambre,
        desc: "Golden grilled tortilla oozing with melted, gooey cheese.",
        price: 1750,
        rating: 4,
      },
      {
        name: "Guacamole",
        img: images.mexican.guacamole,
        desc: "Golden grilled tortilla oozing with melted, gooey cheese.",
        price: 750,
        rating: 4,
      },
      {
        name: "Elote",
        img: images.mexican.elote,
        desc: "Golden grilled tortilla oozing with melted, gooey cheese.",
        price: 750,
        rating: 4,
      },
      {
        name: "Refried Beans",
        img: images.mexican.beans,
        desc: "Golden grilled tortilla oozing with melted, gooey cheese.",
        price: 750,
        rating: 4,
      },
      {
        name: "Mexican Rice",
        img: images.mexican.mex,
        desc: "Golden grilled tortilla oozing with melted, gooey cheese.",
        price: 750,
        rating: 4,
      },
      {
        name: "Chiles Rellenos",
        img: images.mexican.chiles,
        desc: "Golden grilled tortilla oozing with melted, gooey cheese.",
        price: 750,
        rating: 4,
      },
      {
        name: "Tostadas",
        img: images.mexican.Tostadas,
        desc: "Crispy fried tortillas topped with beans, meat, veggies, and salsa.",
        price: 750,
        rating: 4,
      },
      {
        name: "Sopapillas",
        img: images.mexican.Sopapillas,
        desc: "Puffy fried pastries, usually drizzled with honey or sugar.",
        price: 750,
        rating: 4,
      },
      {
        name: "Birria",
        img: images.mexican.Birria,
        desc: "Slow-cooked, spicy meat stew, often served with tortillas.",
        price: 750,
        rating: 4,
      },
      {
        name: "Enchiladas",
        img: images.mexican.Enchiladas,
        desc: "Rolled tortillas baked with sauce, cheese, and savory fillings.",
        price: 750,
        rating: 4,
      },
    ],
  };

  const foods = foodData[category] || [];
  const totalPages = Math.ceil(foods.length / itemsPerPage);
  const currentPage = Math.floor(startIndex / itemsPerPage);

  const handlePrev = () => {
    if (startIndex > 0) setStartIndex(startIndex - itemsPerPage);
  };
  const handleNext = () => {
    if (startIndex < foods.length - itemsPerPage)
      setStartIndex(startIndex + itemsPerPage);
  };

 const handleImageClick = (food) => {
  navigate("/food-details", {
    state: { food },
  });
};


  return (
    <div className="foodlist-container">
      <h2 className="foodlist-title">
        {category.charAt(0).toUpperCase() + category.slice(1)}{" "}
        {category.toLowerCase() === "beverages" ? "" : "Foods"}
      </h2>

      <div className="carousel-container">
        {startIndex > 0 && (
          <button className="carousel-btn left" onClick={handlePrev}>
            ❮
          </button>
        )}

        <div className="carousel-wrapper">
          <div
            className="foodlist-grid"
            style={{
              transform: `translateX(-${startIndex * (cardWidth + cardGap)}px)`,
            }}
          >
            {foods.map((food, index) => {
              // 👇 Add these lines here, inside the map
              const cartItem = cart.find((f) => f.name === food.name);
              const qty = cartItem ? cartItem.quantity : 0;

              return (
                <div key={index} className="food-card">
                  <div className="food-img-container">
                    <img
                      className="zoom-img"
                      src={food.img}
                      alt={food.name}
                      onClick={() => handleImageClick(food)}
                      style={{ cursor: "pointer" }}
                    />
                    {/* 👁️ Eye icon on left 
                    <span
                      className="eye-icon"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleImageClick(food); // same action as clicking image
                      }}
                    >
                      <FiEye  size={12} color="green"  />
                    </span> 
                    <span
                      className="wishlist-icon"
                      onClick={(e) => {
                        e.stopPropagation(); // prevent navigating to checkout
                        isInWishlist(food.name)
                          ? removeFromWishlist(food.name)
                          : addToWishlist(food);
                      }}
                    >
                      {isInWishlist(food.name) ? "❤️" : "🤍"}
                    </span>*/}
                  </div>
                  

                  <h3>{food.name}</h3>
                  <p>{food.desc}</p>

              {/*    <div className="food-rating">
                    {"⭐".repeat(food.rating)}
                    <span className="rating-number">({food.rating})</span>
                  </div> *

                  <div className="food-bottom">
                    <span className="food-price">₹{food.price}</span>

                    {qty === 0 ? (
                      <button
                        className="food-add-btn"
                        onClick={() => handleAdd(food)}
                      >
                        +
                      </button>
                    ) : (
                      <div className="quantity-controls">
                        <button onClick={() => decrement(food)}>-</button>
                        <span>{qty}</span>
                        <button onClick={() => increment(food)}>+</button>
                      </div>
                    )}
                  </div> */}
                </div>
              );
            })}
          </div>
        </div>

        {startIndex < foods.length - itemsPerPage && (
          <button className="carousel-btn right" onClick={handleNext}>
            ❯
          </button>
        )}
      </div>

      <div className="carousel-dots">
        {Array.from({ length: totalPages }).map((_, pageIndex) => (
          <span
            key={pageIndex}
            className={`dot ${pageIndex === currentPage ? "active" : ""}`}
            onClick={() => setStartIndex(pageIndex * itemsPerPage)}
          ></span>
        ))}
      </div>
    </div>
  );
}

export default FoodList;
