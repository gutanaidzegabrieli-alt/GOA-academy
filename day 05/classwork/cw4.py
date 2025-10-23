#5) მოცემულია ორი რიცხვი a და b. 
 #თუ  ერთ-ერთი მაინც  მეტია 5-ზე, დაბეჭდე "ერთ-ერთი პირობა მაინც"
#" სწორია", წინააღმდეგ შემთხვევაში — "არც ერთი პირობა არ შესრულდა".


a=int(input("Enter a number: "))
b=int(input("Enter another number: "))
if a>5 or b>5:
    print("erti-erti piroba mainc sworia")
else:
    print("arci erti piroba ar shesrulda")
