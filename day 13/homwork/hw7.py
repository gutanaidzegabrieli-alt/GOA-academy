#1-დან 10-მდე თუ რიცხვი იყოფა სამზე გამოიტანე True, სხვა შემთხვევაში False
for i in range(1,10+1):
    if i % 3 == 0:
        print(i, True)
    else:
        print(i, False)