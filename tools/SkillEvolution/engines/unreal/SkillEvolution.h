#pragma once

#include "CoreMinimal.h"
#include "JsonObjectConverter.h"
#include "SkillEvolution.generated.h"

USTRUCT(BlueprintType)
struct FSkillEvolutionNodes
{
    GENERATED_BODY()
    UPROPERTY(EditAnywhere, BlueprintReadWrite)
    FString Id{};
    UPROPERTY(EditAnywhere, BlueprintReadWrite)
    FString Name{};
    UPROPERTY(EditAnywhere, BlueprintReadWrite)
    double Level{};
    UPROPERTY(EditAnywhere, BlueprintReadWrite)
    double Cost{};
    UPROPERTY(EditAnywhere, BlueprintReadWrite)
    TArray<FString> Requires{};
};

USTRUCT(BlueprintType)
struct FSkillEvolutionData
{
    GENERATED_BODY()
    UPROPERTY(EditAnywhere, BlueprintReadWrite)
    double Version{};
    UPROPERTY(EditAnywhere, BlueprintReadWrite)
    double Level{};
    UPROPERTY(EditAnywhere, BlueprintReadWrite)
    double Budget{};
    UPROPERTY(EditAnywhere, BlueprintReadWrite)
    TArray<FString> Owned{};
    UPROPERTY(EditAnywhere, BlueprintReadWrite)
    TArray<FSkillEvolutionNodes> Nodes{};
};

namespace SkillEvolution
{
    inline bool Parse(const FString& Text, FSkillEvolutionData& Data)
    {
        return FJsonObjectConverter::JsonObjectStringToUStruct(Text, &Data, 0, 0) && Data.Version == 1;
    }

    inline bool Write(const FSkillEvolutionData& Data, FString& Text)
    {
        return FJsonObjectConverter::UStructToJsonObjectString(Data, Text);
    }
}
