#1) შექმენი ცარიელი set და მასში დაამატე რიცხვები 1, 2 და 3 add() მეთოდის გამოყენებით.

my_set = set()
my_set.add(1)
my_set.add(2)
my_set.add(3)
print(my_set)


#2) მომხმარებელს შეაყვანინე 3 სიტყვა და თითოეული დაამატე set-ში.ბოლოს დაბეჭდე set.

user_set = set()
for i in range(3):
    word = input("შეიყვანეთ სიტყვა: ")
    user_set.add(word)
print(user_set)

#3) შექმენი ორი set და გააერთიანე ისინი

set1 = {1, 2, 3}
set2 = {4, 5, 6}
both_sets = set1.union(set2)
print(both_sets)
