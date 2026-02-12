#1) შექმენით ცარიელი სეტი, დაამატეთ მასში რამდენიმე რიცხვი და შემდეგ ამოიტანეთ ის რიცხვები რომლებიც ლუწია.
numbers = set()
numbers.add(1)
numbers.add(2)
numbers.add(3)
numbers.add(4)
numbers.add(5)

even_numbers = {num for num in numbers if num % 2 == 0}
print(even_numbers)



#2) შექმენით ცარიელი სეტი, დაამატეთ მასში რამდენიმე რიცხვი და შემდეგ ამოიტანეთ ის რიცხვები რომლებიც კენტია.

numbers = set()
numbers.add(1)
numbers.add(2)
numbers.add(3)
numbers.add(4)
numbers.add(5)

odd_numbers = {num for num in numbers if num % 2 != 0}
print(odd_numbers)


#შექმენით სეტი სადაც ექნება რაიმე მნიშვნელობები გადავემული და ამ სეტში დაამატეთ for ციკლით(11 - დან 20 - ის      ჩათვლით) რიცხვები(update უნდა გამოიყენოთ)
values = { 'apple', 'banana', 'cherry' }
for i in range(11, 21):
    values.add(i)
print(values)

#შექმენით სეტი და დაამატეთ რამდენიმე რიცხვი შემდეგ ჯერ remove ით ამოაგდეთ რიცხვები და შემდეგ discard ით        დაბეჭდეთ დახელახლა დაამატეთ update ით რიცხვები
numbers = {1, 2, 3, 4, 5}
numbers.remove(3)
print(numbers)
numbers.discard(4)
print(numbers)
numbers.update([6, 7, 8])
print(numbers)