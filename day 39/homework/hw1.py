#დაპრინტეთ დადებითი, უარყოფითი რიცხვების და ნულების რაოდენობა კონკრეტული თაფლის გამოყენებით,
tuple = (1, 2, 3, -4, 50, -6, 89, -100, 700, -3, 0.5, 0)
positive_count = 0
negative_count = 0
zero_count = 0

for num in tuple:
    if num > 0:
        positive_count += 1
    elif num < 0:
        negative_count += 1
    else:
        zero_count += 1

print("დადებითი რიცხვების რაოდენობა:", positive_count)
print("უარყოფითი რიცხვების რაოდენობა:", negative_count)
print("ნულების რაოდენობა:", zero_count)

#იგივე თაფლის გამოყენებით, გამოიტანეთ კენტი და ლუწი რიცხვები
even_count = 0
odd_count = 0

for num in tuple:
    if num % 2 == 0:
        even_count += 1
    else:
        odd_count += 1

print("ლუწი რიცხვების რაოდენობა:", even_count)
print("კენტი რიცხვების რაოდენობა:", odd_count)


#იგივე თაფლის გამოყენებით გამოიტანეთ უდიდესი და უმცირესი რიცხვი (max() / min() ფუნქციების გარეშე)

max_num = tuple[0]
min_num = tuple[0]

for num in tuple:
    if num > max_num:
        max_num = num
    if num < min_num:
        min_num = num
print("უდიდესი რიცხვი:", max_num)
print("უმცირესი რიცხვი:", min_num)


#იგივე თაფლის გამოყენებით, გამოიტანეთ მისი პირველი და ბოლო ელემენტის ჯამი

first_last_sum = tuple[0] + tuple[-1]
print("პირველი და ბოლო ელემენტის ჯამი:", first_last_sum)


#იგივე თაფლის გამოყენებით, გადაამრავლეთ ყველა რიცხვი ერთმანეთზე
product = 1
for num in tuple:
    product *= num
print("ყველა რიცხვის ნამრავლი:", product)

#(hard) იგივე თაფლის გამოყენებით, ამოშალეთ ის რიცხვები რომლებიც მეორდება (hint: set() function)

unique_numbers = set(tuple)
print("უნიკალური რიცხვები:", unique_numbers)
