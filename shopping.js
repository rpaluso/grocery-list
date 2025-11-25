console.log("🍋", "🫑", "🍞", "🥩", "🥛", "🥣", "🦞", "🥪");

const addBtn = document.querySelector("#add-btn");
const updateList = (event) => {
    const icon = event.target;
    icon.classList.toggle("in-cart");
    icon.classList.toggle("bi-bag");
    icon.classList.toggle("bi-bag-check");
};

const removeItem = (event) => {
    const icon = event.target;
    icon.parentElement.remove();
};

addBtn.addEventListener("click", ()=> {

    const emojiSelect = document.querySelector("#department");
    const itemInput = document.querySelector("#item")
    const emoji = emojiSelect.value;
    const item = itemInput.value.trim();
    const itemDiv = buildItem(emoji, item);

    if(item) {
        const itemDiv = buildItem(emoji, item);
        document.querySelector(".right").append(itemDiv);
    } else {
        alert("Please enter an item name");
    }

   
    itemInput.value = "";
    itemInput.focus();
    emojiSelect.value = "🥣";
});

function buildItem(emoji, item) {
const itemDiv = document.createElement("div");
const emojiSpan = document.createElement("span");
const itemSpan = document.createElement("span");
const bagIcon = document.createElement("i");
const trashIcon = document.createElement("i");

itemDiv.className = "item";
emojiSpan.className = "emoji";
emojiSpan.innerText = emoji;
itemSpan.className = "item-description";
itemSpan.innerText = item;
bagIcon.className = "bi bi-bag add-icon";
bagIcon.addEventListener("click", updateList);
trashIcon.className = "bi bi-trash delete-icon";
trashIcon.addEventListener("click", removeItem);
itemDiv.append(emojiSpan, itemSpan, bagIcon, trashIcon);

return itemDiv;
};