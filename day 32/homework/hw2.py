#7) დაამატეთ სეტში ერთი ელემენტი.
my_set = {1, 2, 3}
my_set.add(4)
print(my_set)  

#8) დაამატეთ სეტში რამდენიმე ელემენტი.
my_set.update({5, 6, 7})
print(my_set)


#9) სეტიდან წაშალეთ კონკრეტული ელემენტი.
my_set.remove(4)
print(my_set)

#10) სეტიდან წაშალეთ კონკრეტული ელემენტი(მეორე ხერხით).
my_set.discard(5)
print(my_set)


#11) for ციკლით დაამატეთ ცარიელ სეტში 1 - დან 20 - მდე რიცხვები(add - ის გამოყენებით).
my_set = set()
for i in range(1, 21):
    my_set.add(i)
print(my_set)

#12) for ციკლით დაამატეთ ცარიელ სეტში 1 - დან 20 - მდე რიცხვები(update - ის გამოყენებით).

my_set = set()
for i in range(1, 21):
    my_set.update({i})
print(my_set)


#14) while ციკლით დაამატეთ ცარიელ სეტში 1- დან 20 - მდე რიცხვებ(update - ის გამოყენებით).

my_set = set()
i = 1
while i <= 20:
    my_set.update({i})
    i += 1
print(my_set)

#15) while ციკლით სეტიდან ამოშალეთ ლუწი რიცხვები(discard - ის გამოყენებით).

my_set = set(range(1, 21))
i = 1
while i <= 20:
    if i % 2 == 0:
        my_set.discard(i)
    i += 1
print(my_set)
