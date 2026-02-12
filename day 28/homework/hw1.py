#შექმენით ცარიელი სია ( [] ) და ჩაამატეთ მასში 6 ელემენტი, ნებისმიერი მონაცემის ტიპის
my_list = []
my_list.append(10)          
my_list.append(3.14)       
my_list.append("Hello")    
my_list.append([1, 2, 3])  
my_list.append((4, 5))     
my_list.append({6: "six"}) 
print("სია:", my_list)

#შექმენით სია, სადაც იქნება ნებისმიერი ორი ელემენტი, ფუნქციის გამოყენებით კი დაამატეთ მესამე ელემენტი სიაში

def add_element_to_list(lst, element):
    lst.append(element)
my_list2 = [1, 2]
add_element_to_list(my_list2, 3)
print("სია:", my_list2)


# შექმენით ცვლადი, რომელსაც მნიშვნელობად მიანიჭებთ რაღაცა სიტყვას, შემდეგ დათვალეთ ამ სიტყვის სიგრძე
my_string = "Hello, World!"
print("სიტყვის სიგრძე:", len(my_string))


#შექმენით რაღაც სია რამოდენიმე ელემენტით და დათვალეთ მაგ სიის სიგრძე

my_list3 = [1, 2, 3, 4, 5]
print("სიის სიგრძე:", len(my_list3))


#აიღეთ წინადადება "Hello World" და დაყავით სიტყვებად

sentence = "Hello World"
words = sentence.split()
print("სიტყვები:", words)


#აიღეთ წინადადება "I am learning python" და ესეც დაყავით სიტყვებად
sentence2 = "i am learning python"
words2 = sentence2.split()
print("სიტყვები:",words2)


#აიღეთ სია ["py", "thon"] და გააერთიანეთ ერთ წინადადებად
my_list4 = ["py", "thon"]
sentence3 = "".join(my_list4)
print("ერთიანი წინადადება:", sentence3)

#აიღეთ სია ["me", "dzalian", "miyvars", "mwvane", "vashli", "imitoro", "magaria"] და გააერთიანეთ ერთ წინადადებად

my_list5 = ["me", "dzalian", "miyvars", "mwvane", "vashli", "imitoro", "magaria"]
sentence4 = "".join(my_list5)
print("ერთიანი წინადადება:", sentence4)