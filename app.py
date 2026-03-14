from flask import Flask, render_template, request, jsonify

app = Flask(__name__)

# Home page
@app.route("/")
def home():
    return render_template("index.html")



@app.route("/calculate", methods=["POST"])
def calculate():

    data = request.get_json()


    expression = data.get("expression", "")

    try:

        result = eval(expression)

        return jsonify({
            "status": "success",
            "result": result
        })

    except ZeroDivisionError:
        return jsonify({
            "status": "error",
            "result": "Cannot divide by zero"
        })

    except Exception:
        return jsonify({
            "status": "error",
            "result": "Invalid expression"
        })


if __name__ == "__main__":
    app.run(debug=True)