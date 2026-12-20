#pragma once

#include "CoreMinimal.h"
#include "JsonObjectConverter.h"
#include "SkillRegression.generated.h"

USTRUCT(BlueprintType)
struct FSkillRegressionBeforeItem
{
    GENERATED_BODY()
    UPROPERTY(EditAnywhere, BlueprintReadWrite)
    FString Id{};
    UPROPERTY(EditAnywhere, BlueprintReadWrite)
    FString Name{};
    UPROPERTY(EditAnywhere, BlueprintReadWrite)
    double Damage{};
    UPROPERTY(EditAnywhere, BlueprintReadWrite)
    double Mana{};
    UPROPERTY(EditAnywhere, BlueprintReadWrite)
    double CooldownMs{};
    UPROPERTY(EditAnywhere, BlueprintReadWrite)
    double Hits{};
};

USTRUCT(BlueprintType)
struct FSkillRegressionAfterItem
{
    GENERATED_BODY()
    UPROPERTY(EditAnywhere, BlueprintReadWrite)
    FString Id{};
    UPROPERTY(EditAnywhere, BlueprintReadWrite)
    FString Name{};
    UPROPERTY(EditAnywhere, BlueprintReadWrite)
    double Damage{};
    UPROPERTY(EditAnywhere, BlueprintReadWrite)
    double Mana{};
    UPROPERTY(EditAnywhere, BlueprintReadWrite)
    double CooldownMs{};
    UPROPERTY(EditAnywhere, BlueprintReadWrite)
    double Hits{};
};

USTRUCT(BlueprintType)
struct FSkillRegressionData
{
    GENERATED_BODY()
    UPROPERTY(EditAnywhere, BlueprintReadWrite)
    double Version{};
    UPROPERTY(EditAnywhere, BlueprintReadWrite)
    double TolerancePct{};
    UPROPERTY(EditAnywhere, BlueprintReadWrite)
    TArray<FSkillRegressionBeforeItem> Before{};
    UPROPERTY(EditAnywhere, BlueprintReadWrite)
    TArray<FSkillRegressionAfterItem> After{};
};

namespace SkillRegression
{
    inline bool Parse(const FString& Text, FSkillRegressionData& Data)
    {
        return FJsonObjectConverter::JsonObjectStringToUStruct(Text, &Data, 0, 0) && Data.Version == 1;
    }

    inline bool Write(const FSkillRegressionData& Data, FString& Text)
    {
        return FJsonObjectConverter::UStructToJsonObjectString(Data, Text);
    }
}
