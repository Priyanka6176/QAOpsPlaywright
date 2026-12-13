Feature: Ecommerce2 Error Validation
@Validation
@foo
  Scenario Outline: Error Validation
  Given a login with Ecommerce2 apllication with "<username>" and "<password>"
    Then Verify Error message is displayed

# parameterized below examples credentials should be used for login and it can be worked only when 
# "Scenario Outline" mentioned
    Examples:
    |username                     |password     |
    |priyankaindulkar032@gmail.com|Priyanka@6176|
    |Priya@123                    |Test@142     | 