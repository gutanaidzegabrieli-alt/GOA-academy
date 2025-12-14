#პარამეტრი იქნება ასაკი, if statement-ის გამოყენებით, თუ ასაკი მეტია 18ზე გამოიტანეთ True, სხვა შემთხვევაში False
def check_age(age):
    if age > 18:
       print (True)
    else:
        print (False)
    
(check_age(20))
(check_age(15))