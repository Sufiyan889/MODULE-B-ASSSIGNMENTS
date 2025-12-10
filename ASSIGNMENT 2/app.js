let exp1 = ((4 + 5) && "abc" || false + "test")*(a-- || --a) || (false && (++a + 1))* "end";
// (4+5) = 9
// 9 && "abc"= "abc"
// "abc" || false + "test" = "abc"
// a-- || --a = 5
// abc * 5 = NaN
// false && (++a + 1) = false
// false * end = NaN
// NaN || NaN = NaN

// ANSWER ----
// exp1 = NaN
// a = 5
console.log(exp1);



let exp2 = 10 * ("foo" && 5 + (++a) || "bar") && (false + "test") || 0 && true;
// ("foo" && 5 + (++a) || "bar") = 11
// 10*11 = 110
// (false + "test") || 0 && true = falsetest

// // ANSWERS ----
// exp2 = falsetest



let exp3 = 3 + (a-- || "start") * 4 &&(--a +"value")* (1 + 2) + "result";
// (a-- || "start") = 4
// 3 + 4 = 7
// 7 * 4 = 28
// 28 &&(--a +"value") = 4value
// (1 + 2) + "result" = 3result
// 4value * 3result = NaN

// ANSWERS
// exp3 = NaN



let exp4 = "hello" * (++a + true) || (2 + 3 * "abc") * (0 + 1) + "xyz" && 0;
// (++a + true) || (2 + 3 * "abc") = 7
// "hello" * 7 = NaN
// (0 + 1) + "xyz" && 0 = 0
// NaN * 0 = NaN

// ANSWERS ----
// exp4 = NaN



let exp5 = (true || (0 + 1) * "test" && 4) || (false && 3 + "value") * a-- + 2;
// (true || (0 + 1) * "test" && 4) = true

// ANSWERS ----
// exp5 = true



let exp6 = ++a + "abc" && (4 * 2) + 3 || (0 + 1) && (3 * "hello") || a--;
// // ++a + "abc" && (4 * 2) + 3 = 9

// ANSWER ----
// exp6 = 9



let exp7 = ("foo" + 5) * (++a + true) || 2 * 3 + (true + 2) || "result";
// ("foo" + 5) * (++a + true) = NaN
// 2 * 3 + (true + 2) || "result" = 9

// ANSWERS ----
// exp7 = 9



let exp8 = (0 + 1) && (true + 0) || (false + "test") * 4 && 3 + 2 || "value";
// (0 + 1) && (true + 0) = 1

// ANSWER ----
// exp8 = 1



let exp9 = 3 * "abc" + (true + 1) || (++a + "test") && (3 + "result") || null;
// "abc" + (true + 1) = "abc2"
// 3 * "abc2" = NaN
// (++a + "test") && (3 + "result") = "3result"

// ANSWER ----
// exp9 = "3result"



let exp10 = (++a + false) && "start" || 0 + 1 && "value" || 5 * "end" && a++;
// (++a + false) && "start" = "start"

// ANSWER ----
// exp10 = "start"



let exp11 = (false && "hello") + (a++ || 3 + "test") * 4 || 5 * "abc" && 0;
// (false && "hello") = false
// (a++ || 3 + "test") = 5
// false + 6 = 5
// 4 || 5 * "abc" && 0 = 4
// 5 * 4 = 20



let exp12 = "hello" * (true + 0) + 2 || (false + 1) * 3 && "result" || 4 + "test";
// "hello" * (true + 0) + 2 = NaN
// (false + 1) * 3 && "result" = "result"

// ANSWER ----
// exp12 = "result"



let exp13 = 5 * (a++ || false) + 2 && (false + "test") || 3 * "end" && 4;
// (a++ || false) + 2 && (false + "test") = "falsetest"

// ANSWER ----
// exp13 = "fasletest"



let exp14 = (false + "abc") * 2 || (--a + 1) * "start" + 3 && 4 || "end";
// (false + "abc") * 2 = NaN
// (--a + 1) * "start" + 3 && 4 = NaN
// NaN || "end" = "end"

// ANSWER ---- 
// exp14 = "end"



let exp15 = (0 + "foo") * 3 + (true &&"result") || "start" + (++a + 1) * 4
// (0 + "foo") * 3 + (true &&"result") = "NaNresult"

// ANSWER ----
// exp15 = "NaNresult"



let exp16 = 2 * "end" || (false && true) || "start" + (--a + 2) * 5 && null;
// 2 * "end" = NaN
// (false && true) = false
// "start" + (--a + 2) * 5 && null = null

// ANSWER ----
// exp16 = null



let exp17 = 3 + 2 * ("test" + a--) && (false + 3) * 5 || 0 + "value" && 4;
// 3 + 2 * ("test" + a--) = NaN

// ANSWER ----
// exp17 = NaN



let exp18 = "start" && (false || 2 * "end") || (++a + 1) * 3 + "result" && 0;
// "start" && (false || 2 * "end") = NaN
// (++a + 1) * 3 + "result" && 0 = 0

// ANSWER ----
// exp18 = 0



let exp19 = ((5 + 1) && "foo") || (++a + 2) * (false + 3) + "test" && 7;
// ((5 + 1) && "foo") = "foo"

// ANSWER ----
// exp19 = "foo"



let exp20 = 2 * 3 + "hello" && (false + ++a) * "result" || "end" + 5 || 0;
// 2 * 3 + "hello" = "6hello"
// (false + ++a) * "result"  = NaN
// "end" + 5 = "end5"

// ANSWER ----
// exp20 = "end5"