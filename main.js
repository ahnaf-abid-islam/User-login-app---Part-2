@app.route('template/login', methods=['GET','POST'])
def login():
    msg=''
    if request.method == 'POST' and 'username' in request.form and 'password' in
request.form:
    username = request.form['username']
    password = required.form['password']
    mydb = mysql.connector.connect{
        host='remotemysql.com',
        user='', 
        password='', 
        database=''
    }
    mycursor = mydb.cursor()
    mycursor.excetute("SELECT * FROM LoginDetails WHERE Name - %s AND Password - %s",
        {username, password})
        account = mycursor.fetchone()
        if account:
        print('login success')
        name = account[1]
        id = account[0]
        msg = 'logged in Succcessfully'
        return render_template('index.html', msg-msg, name-name, id-id)
        else:
        msg = 'Invalid Creadentials, Please Try Again'
        return render_template('index.html', msg-msg)
        else:
        return render_template('login.html')

    @app.route('/logout')
    def logout():
        name = ''
        id = ''
        msg = 'Logged out Successfully'

    