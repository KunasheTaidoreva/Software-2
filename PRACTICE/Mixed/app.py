from flask import Flask,request

app = Flask("__name__")

@app.route("/multiply")
def multiply():
    try:
        num1= request.args.get("num1")
        num2=request.args.get("num2")
        product = float(num1) * float(num2)
        return{"result":str(product)}
    except:
        print("error")

if __name__ =="__main__":
    app.run(debug=True)