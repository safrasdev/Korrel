alert("Welcome to Korrel language. it's a very basic console based coding language created by Safras. Your codes output will be displayed on your browser console. You can type /help for coding guide. Thank you")

const memory = {};
let codeEditor = document.querySelector(".code_editor");

codeEditor.addEventListener('keydown', function(){
    if (event.key === "Enter" && !event.shiftKey && !event.ctrlKey && !event.altKey && !event.metaKey){
        let input = codeEditor.value.split("\n");
        let newLine = input.at(-1);
        let tokens = newLine.match(/"[^"]*"|\S+/g);
        if(tokens){
            let command = tokens[0].toLowerCase();
            let rawValue = tokens.at(-1);
            let value = rawValue?.startsWith('"') ? rawValue.slice(1, -1) : rawValue;
            
            switch (command){
                case "say":
                    if(tokens.length > 2){
                        console.error("Korrel can't accept this format.")
                        break;
                    } else{
                        if(/^".*"$/.test(rawValue)){
                            console.log(value);
                            break;
                        } else{
                            let findValue = memory[value];
                            if(findValue){
                                console.log(findValue)
                                break;
                            }else{
                                console.error("Korrel have no memory call " + value)
                                break;
                            }
                        }
                    }
                case "store":
                    let key = tokens[1];
                    if(tokens.length > 3 || /\d/.test(key)){
                        console.error("Korrel can't accept this format.")
                        break;
                    } else{
                        key = tokens[1];
                        memory[key] = value;
                        break;
                    }
                case "do":
                    let mathRegex = /^[0-9+\-*/%().\s]+$/;
                    let nameRegex = /[a-zA-Z]+/g;
                    if(tokens.length > 2){
                        console.error("Korrel can't accept this format.")
                        break;
                    } else{
                            if(mathRegex.test(value)){
                            if(/^".*"$/.test(rawValue)){
                                let result = eval(value);
                                console.log(result)
                                break;
                            } else{
                                console.error("Korrel can't accept this format.")
                                break;
                            }
                        } else if (nameRegex.test(value)){
                            let varNames = value.match(/[a-zA-Z]+/g);
                            if(/^".*"$/.test(rawValue)){
                                for (let keyValue of varNames){
                                    let keyToFind = keyValue;
                                    let searchValue = keyToFind in memory;
                                    if(searchValue){
                                        let regexKey = new RegExp(`\\b${keyToFind}\\b`, "g");
                                        value = value.replace(regexKey, memory[keyToFind])
                                    } else{ 
                                        console.error(`The ${keyToFind} variable is not exist.`);
                                    }
                                }
                                if(mathRegex.test(value)){
                                    let result = eval(value);
                                    console.log(result)
                                    break;
                                } else{
                                    console.error("Korrel can't accept this format.")
                                    break;
                                }
                            } else{
                                console.error("Korrel can't accept this format.")
                                break;
                            }
                        }
                    }

                    

                    // if(mathRegex.test(value) && /^".*"$/.test(rawValue)){
                    //     let result = eval(value);
                    //     console.log(result)
                    //     break;
                    // } else{
                    //     let varNames = value.match(/[a-zA-Z]+/g);
                    //     for (let keyValue of varNames){
                    //         let keyToFind = keyValue;
                    //         let searchValue = keyToFind in memory;
                    //         if(searchValue){
                    //             let regexKey = new RegExp(`\\b${keyToFind}\\b`, "g");
                    //             value = value.replace(regexKey, memory[keyToFind])
                    //         } else{ 
                    //             console.error("The variable is not exist.");
                    //         }
                    //     }
                    //     console.log("value is " + value)
                    //     if(mathRegex.test(value)){
                    //         let result = eval(value);
                    //         console.log(result)
                    //         break;
                    //     } else{
                    //         console.error("Korrel can't accept this format.")
                    //         break;
                    //     }
                    // }

                    // if(mathRegex.test(value) && /^".*"$/.test(rawValue)){
                    //     let result = eval(value);
                    //     console.log(result)
                    //     break;
                    // } else{
                    //     let varNames = value.match(/[a-zA-Z]+/g);
                    //     console.log(varNames)
                    //     // [number, hello]
                    //     for (let keyValue of varNames){
                    //         let keyToFind = keyValue; //number
                    //         console.log(keyToFind)
                    //         let searchValue = keyToFind in memory;
                    //         console.log(searchValue)
                    //         if(searchValue){
                    //             let regexKey = new RegExp(`\\b${keyToFind}\\b`, "g");
                    //             value = value.replace(regexKey, memory[keyToFind])
                    //             //[11 + 20]
                    //         } else{ 
                    //             console.error("The variable is not exist.");
                    //         }
                    //     }
                    //     console.log("value is " + value)
                    //     if(mathRegex.test(value)){
                    //         let result = eval(value);
                    //         console.log(result)
                    //         break;
                    //     } else{
                    //         console.error("Korrel can't accept this format.")
                    //         break;
                    //     }
                    // }
                case "clean":
                    if(newLine.toLowerCase() == "clean"){
                        console.clear();
                        codeEditor.value = "";
                        break;
                    }else{
                        console.error("Korrel can't accept this format.")
                        break;
                    }

                case "/help":
                    if(newLine.toLowerCase() == "/help"){
                        console.log('"say" this command use to log something in console. Eg: say "Hello World"')
                        console.log("-----------------------------------------------------------------")
                        console.log('"store" this command use to store somthing in a varibale. Eg: store var_name "Hello"')
                        console.log('Then later you can see your variable by calling the variable name in "say" command. Eg: say var_name')
                        console.log("-----------------------------------------------------------------")
                        console.log('"do" this command use to perfom math. Eg: do "1 + 1"')
                        console.log('you can also do math using variable(s) that have NUMBERS. Eg: do "var_name + 10"')
                        console.log('NOTE: Your variable must be contain only Numbers')
                        console.log("-----------------------------------------------------------------")
                        console.log('"clean" this command helps you to clean your console and text area')
                        break;
                    }else{
                        console.error("Korrel can't accept this format.")
                        break;
                    }

                default:
                    console.error("Korrel doesn't understand what you mean.");
                    break;
            }
        }
    }
});
