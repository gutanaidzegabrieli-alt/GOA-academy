#1)შექმენით რამე ჩვეულებრივი dictionary, იყოს მაგ. მეგობრის ან ოჯახის წევრის სახელი, გვარი, ასაკი და ერთი ნებისმიერი რამ

dict = {
    "first_name": "ნიკა",
    "last_name": "ბაქრაძე",
    "age": 15,
    "hobby": "მუსიკა"
}

#2)for ლუპის გამოყენებით იგივე dictionary-დან დაპრინტეთ ყველა key
for key in dict.keys():
    print(key)

#3)for ლუპის გამოყენებით იგივე dictionary-დან დაპრინტეთ ყველა value
for value in dict.values():
    print(value)

#4)საკვანძო სიტყვის გამოყენებით წაშალეთ ერთი key თავისი value-თი
del dict["age"]
print(dict)


#5)ახსნილი ფუნქციის გამოყენებით მთლიანი dictionary-დან ამოშალეთ ერთი ნებისმიერი key
dict.pop("hobby")
print(dict)

#6)ახსნილი ფუნქციის გამოყენებით გააპრიალეთ მთლიანი dictionary (წაშალეთ ყველაფერი ;დ)

dict.clear()
print(dict)

#7)აიღეთ არსებული  dictionary-დან ასაკი, და შეუცვალეთ  მას მნიშვნელობა
dict["age"] = 16
print(dict)