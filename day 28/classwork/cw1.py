#lst = ["Gamarjoba",  6, 8.9, True], მოცემულ მასივში რაღაც ფუნქციის გამოყენებით ჩაამატეთ ნებისმიერი ტიპის მონაცემი

lst = ["Gamarjoba",  6, 8.9, True]
lst.append(None)  
print(lst)


#აიღეთ ნებისმიერი სტრინგი და დათვალეთ რამდენი ასოა მასში

string = "banana"
count_a = string.count('a')
print(count_a)


#აიღეთ მასივი: lst = [1, 2, 3] და დათვალეთ რამდენი ელემენტია მასში

lst = [1, 2, 3]
length = len(lst)
print(length)

#აიღეთ წინადადება "I love python". რაღაც ფუნქციის გამოყენებით დაყავით წინადადება სიტყვებად

sentence = "I love python"
words = sentence.split()
print(words)


#მოცემულია მასივი: lst = ['h', 'j', 'k'], გააერთიანეთ მისი ელემენტები ერთ სტრინგად

lst = ['h', 'j', 'k']
result = ''.join(lst)
print(result)

#აიღეთ რაღაც ნებისმიერი სიტყვა ან წინადადება და ყველა ასო დიდ ასოდ გადააქციეთ

text = "hello world"
upper_text = text.upper()
print(upper_text)


#აიღეთ რაღაც ნებისმიერი სიტყვა ან წინადადება და ყველა ასო პატარ ასოდ გადააქციეთ

text = "HELLO WORLD"
lower_text = text.lower()
print(lower_text)


#აიღეთ რაღაც ნებისმიერი სიტყვა და მხოლოდ პირველი ასო გადააქციეთ დიდ ასოდ

text = "hello world"
capitalized_text = text.capitalize()
print(capitalized_text)


#მოცემულია სია: lst =  [1, 2, 3], და ამოშალეთ ამ სიიდან სამიანი

lst = [1, 2, 3]
lst.remove(3)
print(lst)

#მოცემულია ცვლადები: var1 = "Gamarjoba", var2 = 5, var3 = 6.7, var4 = True. რაღაც ფუნქციის გამოყენებით გაიგეთ რომელი რა ტიპის ფუნქციაა

var1 = "Gamarjoba"
var2 = 5
var3 = 6.7
var4 = True

print(type(var1))
print(type(var2))
print(type(var3))
print(type(var4))