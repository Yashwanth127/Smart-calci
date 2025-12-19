from flask import Flask, render_template,request,jsonify

app=Flask(__name__)

@app.route("/")
def home():
    return render_template("index.html")

@app.route("/calculate", method=["POST"])
def calculate():
    data = request.get_json()
    expression = data.get("expression", "")

    try:
        result = eval(expression)
        return jsonify({"result ": result})
    except:
        return jsonify({"result": "Error"})

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000)


