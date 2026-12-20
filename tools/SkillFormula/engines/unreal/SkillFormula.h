#pragma once

#include "CoreMinimal.h"
#include "JsonObjectConverter.h"
#include "SkillFormula.generated.h"

USTRUCT(BlueprintType)
struct FSkillFormulaVariablesItem
{
    GENERATED_BODY()
    UPROPERTY(EditAnywhere, BlueprintReadWrite)
    FString Name{};
    UPROPERTY(EditAnywhere, BlueprintReadWrite)
    double Value{};
};

USTRUCT(BlueprintType)
struct FSkillFormulaData
{
    GENERATED_BODY()
    UPROPERTY(EditAnywhere, BlueprintReadWrite)
    double Version{};
    UPROPERTY(EditAnywhere, BlueprintReadWrite)
    FString Expression{};
    UPROPERTY(EditAnywhere, BlueprintReadWrite)
    FString Axis{};
    UPROPERTY(EditAnywhere, BlueprintReadWrite)
    double Start{};
    UPROPERTY(EditAnywhere, BlueprintReadWrite)
    double End{};
    UPROPERTY(EditAnywhere, BlueprintReadWrite)
    double Step{};
    UPROPERTY(EditAnywhere, BlueprintReadWrite)
    FString Expected{};
    UPROPERTY(EditAnywhere, BlueprintReadWrite)
    double MaxJump{};
    UPROPERTY(EditAnywhere, BlueprintReadWrite)
    TArray<FSkillFormulaVariablesItem> Variables{};
};

namespace SkillFormula
{
    inline bool Parse(const FString& Text, FSkillFormulaData& Data)
    {
        return FJsonObjectConverter::JsonObjectStringToUStruct(Text, &Data, 0, 0) && Data.Version == 1;
    }

    inline bool Write(const FSkillFormulaData& Data, FString& Text)
    {
        return FJsonObjectConverter::UStructToJsonObjectString(Data, Text);
    }
}
