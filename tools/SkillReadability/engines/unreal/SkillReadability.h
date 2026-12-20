#pragma once

#include "CoreMinimal.h"
#include "JsonObjectConverter.h"
#include "SkillReadability.generated.h"

USTRUCT(BlueprintType)
struct FSkillReadabilityFocus
{
    GENERATED_BODY()
    UPROPERTY(EditAnywhere, BlueprintReadWrite)
    double X{};
    UPROPERTY(EditAnywhere, BlueprintReadWrite)
    double Y{};
    UPROPERTY(EditAnywhere, BlueprintReadWrite)
    double W{};
    UPROPERTY(EditAnywhere, BlueprintReadWrite)
    double H{};
};

USTRUCT(BlueprintType)
struct FSkillReadabilityData
{
    GENERATED_BODY()
    UPROPERTY(EditAnywhere, BlueprintReadWrite)
    double Version{};
    UPROPERTY(EditAnywhere, BlueprintReadWrite)
    FString Mode{};
    UPROPERTY(EditAnywhere, BlueprintReadWrite)
    double Columns{};
    UPROPERTY(EditAnywhere, BlueprintReadWrite)
    double Rows{};
    UPROPERTY(EditAnywhere, BlueprintReadWrite)
    double Frames{};
    UPROPERTY(EditAnywhere, BlueprintReadWrite)
    double Threshold{};
    UPROPERTY(EditAnywhere, BlueprintReadWrite)
    double ScreenLimit{};
    UPROPERTY(EditAnywhere, BlueprintReadWrite)
    double FocusLimit{};
    UPROPERTY(EditAnywhere, BlueprintReadWrite)
    FSkillReadabilityFocus Focus{};
};

namespace SkillReadability
{
    inline bool Parse(const FString& Text, FSkillReadabilityData& Data)
    {
        return FJsonObjectConverter::JsonObjectStringToUStruct(Text, &Data, 0, 0) && Data.Version == 1;
    }

    inline bool Write(const FSkillReadabilityData& Data, FString& Text)
    {
        return FJsonObjectConverter::UStructToJsonObjectString(Data, Text);
    }
}
