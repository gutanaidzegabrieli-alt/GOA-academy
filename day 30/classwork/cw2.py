#4) nums = [1, 2, 3, 2, 1, 4, 5, 4] გადააქციე იგი set-ად და დაბეჭდე მხოლოდ უნიკალური რიცხვები(მხოლოდ ერთხელ რომ ხვდება ისეთი ელემენტი)

nums = [1, 2, 3, 2, 1, 4, 5, 4]
unique_nums = set(nums)
print(unique_nums)

#5) მოცემულია set: colors = {"red", "blue"} დაამატე "green".

colors = {"red", "blue"}
colors.add("green")
print(colors)


#6) შექმენი ცარიელი set.for ციკლის გამოყენებით დაამატე მას ყველა ლუწი რიცხვი 0-დან 10-მდე.

even_numbers = set()
for num in range(11):
    if num % 2 == 0:
        even_numbers.add(num)
print(even_numbers)
