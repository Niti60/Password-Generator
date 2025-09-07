let btn = document.querySelector("#btn")
  let lengthpswd = document.querySelector("#lengthpswd")
  let generatedPassword = document.querySelector("#generatedPassword")
  let copy = document.querySelector("#copy")

  // Copy function
  copy.addEventListener('click', () => {
    let passwordText = generatedPassword.innerText.trim()
    if (passwordText === '' || passwordText === '********') {
      alert('⚠️ No password to copy!')
      return
    }
    navigator.clipboard.writeText(passwordText)
      .then(() => {
        // success icon / message
        copy.classList.replace('fa-regular','fa-solid')
        copy.classList.replace('fa-copy','fa-clipboard-check')
        copy.classList.add('animate-fadeIn')

        setTimeout(() => {
          copy.classList.remove("fa-clipboard-check")
          copy.classList.add("fa-copy")
        }, 1500) // reset icon after 1.5s
      })
      .catch(err => {
        alert('Failed to copy: ' + err)
      })
  })

  btn.addEventListener("click", () => {
    let len = lengthpswd.value

    // validation
    if (len === '') {
      alert('Please Enter The Length Of Password')
      return
    }
    if (len > 12) {
      alert(`Are You Serious You want ${len} digit long password?`)
      return
    }

    generatedPassword.innerHTML = ''
    password = '' // clear old password
    Password_Generator(len)
  })

  var password = ''
  const Password_Generator = (Glength) => {
    const Password_Arr = [
      'a','b','A','B','C','D','E','F','G','H','I','J','K','L','M','N','O','P','Q','R','S','T','U','V','W','X','Y','Z',
      'c','d','e','~','`','f','!','@','#','$','%','^','&','*','(',')','-','_','=','+','{','}','[',']','<','>','?',
      'g','h',1,2,3,4,5,6,7,8,9,0,
      'i','j','k','l','m','n','o','p','q','r','s','t','u','v','w','x','y','z'
    ]
    for (let i = 0; i < Glength; i++) {
      let randomIndex = Math.floor(Math.random() * Password_Arr.length)
      password += Password_Arr[randomIndex]
    }
    generatedPassword.innerHTML = password
    lengthpswd.value = ''
  }